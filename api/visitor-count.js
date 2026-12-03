function sendJson(response, status, value) {
  return response.status(status).json(value);
}

module.exports = async function visitorCountHandler(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');

  if (request.method !== 'GET' && request.method !== 'POST') {
    response.setHeader('Allow', 'GET, POST');
    return sendJson(response, 405, { error: 'Method not allowed.' });
  }

  if (request.method === 'POST') {
    const origin = request.headers.origin;
    const host = request.headers.host;
    let originHost = '';
    try {
      originHost = new URL(origin).host;
    } catch (error) {
      return sendJson(response, 403, { error: 'Origin not allowed.' });
    }
    if (!host || originHost.toLowerCase() !== host.toLowerCase()) {
      return sendJson(response, 403, { error: 'Origin not allowed.' });
    }
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!supabaseUrl || !secretKey) {
    console.error('Visitor counter is missing its Supabase environment configuration.');
    return sendJson(response, 503, { error: 'Visitor counter is not configured.' });
  }

  const rpcName = request.method === 'POST'
    ? 'increment_site_visitor_count'
    : 'read_site_visitor_count';
  const endpoint = `${supabaseUrl.replace(/\/+$/, '')}/rest/v1/rpc/${rpcName}`;

  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: {
        apikey: secretKey,
        'Content-Type': 'application/json'
      },
      body: '{}'
    });

    if (!upstream.ok) {
      const details = await upstream.text();
      console.error(`Supabase visitor counter failed (${upstream.status}): ${details.slice(0, 300)}`);
      return sendJson(response, 502, { error: 'Visitor counter service failed.' });
    }

    const total = await upstream.json();
    if (!Number.isSafeInteger(total) || total < 0) {
      console.error('Supabase visitor counter returned an invalid total.');
      return sendJson(response, 502, { error: 'Visitor counter returned invalid data.' });
    }

    return sendJson(response, 200, { total });
  } catch (error) {
    console.error('Could not reach the visitor counter service.', error);
    return sendJson(response, 502, { error: 'Visitor counter service is unavailable.' });
  }
};
