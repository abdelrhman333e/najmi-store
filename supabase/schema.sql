begin;

create table if not exists public.products (
  id text primary key,
  category text not null,
  group_id text,
  name_ar text not null,
  name_en text not null,
  blurb_ar text not null default '',
  blurb_en text not null default '',
  details_ar text not null default '',
  details_en text not null default '',
  image_url text not null,
  images text[] not null default '{}',
  tint text not null default '#ffffff',
  color_ar text not null default '',
  color_en text not null default '',
  sizes text[] not null default '{}',
  price numeric(12, 2) not null check (price >= 0),
  original_price numeric(12, 2) not null check (original_price >= price),
  bundle_eligible boolean not null default false,
  is_active boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_inventory (
  product_id text not null references public.products(id) on delete cascade,
  size text not null default '',
  quantity integer not null check (quantity >= 0),
  updated_at timestamptz not null default now(),
  primary key (product_id, size)
);

create table if not exists public.shipping_rates (
  id text primary key,
  name_ar text not null,
  name_en text not null,
  price numeric(12, 2) not null check (price >= 0),
  is_active boolean not null default false,
  sort_order integer not null default 0
);

create table if not exists public.discount_codes (
  code text primary key check (code = upper(code)),
  discount_type text not null check (discount_type in ('percent', 'fixed')),
  discount_value numeric(12, 2) not null check (discount_value > 0),
  minimum_order numeric(12, 2) not null default 0 check (minimum_order >= 0),
  is_active boolean not null default false,
  starts_at timestamptz,
  ends_at timestamptz,
  max_redemptions integer check (max_redemptions is null or max_redemptions > 0),
  redemption_count integer not null default 0 check (redemption_count >= 0),
  created_at timestamptz not null default now(),
  check (starts_at is null or ends_at is null or ends_at > starts_at)
);

create table if not exists public.store_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_ref text not null unique,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'cancelled')),
  customer_name text not null,
  customer_phone text not null,
  governorate_id text not null references public.shipping_rates(id),
  delivery_address text not null,
  subtotal numeric(12, 2) not null check (subtotal >= 0),
  bundle_discount numeric(12, 2) not null default 0 check (bundle_discount >= 0),
  code_discount numeric(12, 2) not null default 0 check (code_discount >= 0),
  discount_code text references public.discount_codes(code),
  shipping_cost numeric(12, 2) not null check (shipping_cost >= 0),
  total numeric(12, 2) not null check (total >= 0),
  created_at timestamptz not null default now(),
  confirmed_at timestamptz,
  cancelled_at timestamptz
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text references public.products(id) on delete set null,
  product_name_ar text not null,
  product_name_en text not null,
  color_ar text not null default '',
  color_en text not null default '',
  size text not null default '',
  quantity integer not null check (quantity > 0),
  unit_price numeric(12, 2) not null check (unit_price >= 0),
  bundle_eligible boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists products_active_sort_idx
  on public.products (is_active, sort_order);
create index if not exists inventory_product_size_idx
  on public.product_inventory (product_id, size);
create index if not exists orders_status_created_idx
  on public.orders (status, created_at desc);
create index if not exists order_items_order_idx
  on public.order_items (order_id);

alter table public.products enable row level security;
alter table public.product_inventory enable row level security;
alter table public.shipping_rates enable row level security;
alter table public.discount_codes enable row level security;
alter table public.store_settings enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products"
  on public.products for select to anon, authenticated
  using (is_active);

drop policy if exists "Public can read inventory for active products" on public.product_inventory;
create policy "Public can read inventory for active products"
  on public.product_inventory for select to anon, authenticated
  using (
    exists (
      select 1 from public.products
      where products.id = product_inventory.product_id
        and products.is_active
    )
  );

drop policy if exists "Public can read active shipping rates" on public.shipping_rates;
create policy "Public can read active shipping rates"
  on public.shipping_rates for select to anon, authenticated
  using (is_active);

revoke all on public.products, public.product_inventory, public.shipping_rates,
  public.discount_codes, public.store_settings, public.orders, public.order_items from anon, authenticated;
grant select on public.products, public.product_inventory, public.shipping_rates
  to anon, authenticated;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

drop trigger if exists inventory_set_updated_at on public.product_inventory;
create trigger inventory_set_updated_at
  before update on public.product_inventory
  for each row execute function public.set_updated_at();

drop trigger if exists store_settings_set_updated_at on public.store_settings;
create trigger store_settings_set_updated_at
  before update on public.store_settings
  for each row execute function public.set_updated_at();

create or replace function public.apply_order_inventory_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  item record;
begin
  if old.status = 'cancelled' and new.status <> 'cancelled' then
    raise exception 'Cancelled orders cannot be reopened';
  end if;

  if old.status = 'confirmed' and new.status = 'pending' then
    raise exception 'Confirmed orders cannot return to pending';
  end if;

  if new.status = 'confirmed' and old.status is distinct from 'confirmed' then
    for item in
      select product_id, size, sum(quantity)::integer as quantity
      from public.order_items
      where order_id = new.id and product_id is not null
      group by product_id, size
    loop
      update public.product_inventory
      set quantity = quantity - item.quantity
      where product_id = item.product_id
        and size = item.size
        and quantity >= item.quantity;

      if not found then
        raise exception 'Insufficient inventory for product % and size %',
          item.product_id, item.size;
      end if;
    end loop;
    if new.discount_code is not null then
      update public.discount_codes
      set redemption_count = redemption_count + 1
      where code = new.discount_code
        and is_active
        and (starts_at is null or starts_at <= now())
        and (ends_at is null or ends_at > now())
        and (max_redemptions is null or redemption_count < max_redemptions);

      if not found then
        raise exception 'Discount code is no longer available';
      end if;
    end if;
    new.confirmed_at := now();
    new.cancelled_at := null;
  elsif new.status = 'cancelled' then
    new.cancelled_at := now();
    if old.status = 'confirmed' then
      for item in
        select product_id, size, sum(quantity)::integer as quantity
        from public.order_items
        where order_id = new.id and product_id is not null
        group by product_id, size
      loop
        update public.product_inventory
        set quantity = quantity + item.quantity
        where product_id = item.product_id
          and size = item.size;

        if not found then
          raise exception 'Inventory record is missing for product % and size %',
            item.product_id, item.size;
        end if;
      end loop;
      if new.discount_code is not null then
        update public.discount_codes
        set redemption_count = greatest(0, redemption_count - 1)
        where code = new.discount_code;
      end if;
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists orders_apply_inventory_change on public.orders;
create trigger orders_apply_inventory_change
  before update of status on public.orders
  for each row
  when (old.status is distinct from new.status)
  execute function public.apply_order_inventory_change();

create or replace function public.create_pending_order(
  p_customer_name text,
  p_customer_phone text,
  p_governorate_id text,
  p_delivery_address text,
  p_items jsonb,
  p_discount_code text default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  item record;
  product record;
  discount record;
  order_id uuid;
  order_ref text;
  lines jsonb := '[]'::jsonb;
  subtotal numeric(12, 2) := 0;
  bundle_prices numeric[] := array[]::numeric[];
  bundle_qty integer;
  bundle_price numeric(12, 2);
  bundle_discount numeric(12, 2) := 0;
  code_discount numeric(12, 2) := 0;
  shipping_cost numeric(12, 2);
  free_shipping_from numeric(12, 2);
  after_discounts numeric(12, 2);
  total numeric(12, 2);
  discount_code text;
  normalized_phone text;
  bundle_units integer;
  bundle_group integer;
  bundle_index integer;
  bundle_total numeric(12, 2);
begin
  normalized_phone := regexp_replace(
    translate(trim(coalesce(p_customer_phone, '')), '٠١٢٣٤٥٦٧٨٩', '0123456789'),
    '[^0-9]', '', 'g'
  );

  if length(trim(coalesce(p_customer_name, ''))) not between 2 and 80
    or length(normalized_phone) not between 10 and 15
    or length(trim(coalesce(p_delivery_address, ''))) not between 5 and 250
    or p_governorate_id is null then
    raise exception 'Customer and delivery details are invalid';
  end if;

  if jsonb_typeof(p_items) is distinct from 'array' then
    raise exception 'Order items must be an array';
  end if;
  if jsonb_array_length(p_items) < 1 or jsonb_array_length(p_items) > 30 then
    raise exception 'Order must contain between 1 and 30 item entries';
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_items) as entry(value)
    where jsonb_typeof(entry.value) <> 'object'
      or coalesce(entry.value ->> 'product_id', '') = ''
      or coalesce(entry.value ->> 'quantity', '') !~ '^[1-9][0-9]?$'
      or length(coalesce(entry.value ->> 'size', '')) > 24
  ) then
    raise exception 'One or more order items are invalid';
  end if;

  if not exists (
    select 1 from public.shipping_rates
    where id = p_governorate_id and is_active
  ) then
    raise exception 'Shipping is unavailable for the selected governorate';
  end if;

  select (value #>> '{}')::integer
  into bundle_qty
  from public.store_settings where key = 'bundle_qty';
  bundle_qty := coalesce(bundle_qty, 0);
  if bundle_qty < 0 then raise exception 'Bundle quantity setting is invalid'; end if;

  select (value #>> '{}')::numeric
  into bundle_price
  from public.store_settings where key = 'bundle_price';
  if bundle_qty > 0 and bundle_price is null then
    raise exception 'Bundle price must be configured when bundle quantity is enabled';
  end if;
  bundle_price := coalesce(bundle_price, 0);

  select (value #>> '{}')::numeric
  into free_shipping_from
  from public.store_settings where key = 'free_shipping_from';
  free_shipping_from := coalesce(free_shipping_from, 0);

  for item in
    select
      entry.value ->> 'product_id' as product_id,
      coalesce(entry.value ->> 'size', '') as size,
      sum((entry.value ->> 'quantity')::integer)::integer as quantity
    from jsonb_array_elements(p_items) as entry(value)
    group by entry.value ->> 'product_id', coalesce(entry.value ->> 'size', '')
    order by entry.value ->> 'product_id', coalesce(entry.value ->> 'size', '')
  loop
    if item.quantity > 99 then
      raise exception 'Quantity for a product and size cannot exceed 99';
    end if;

    select
      p.id, p.name_ar, p.name_en, p.color_ar, p.color_en,
      p.price, p.bundle_eligible, inventory.quantity
    into product
    from public.products as p
    join public.product_inventory as inventory
      on inventory.product_id = p.id and inventory.size = item.size
    where p.id = item.product_id and p.is_active
    for update of inventory;

    if not found then
      raise exception 'Product, size, or inventory is unavailable';
    end if;
    if product.quantity < item.quantity then
      raise exception 'Requested quantity exceeds available inventory';
    end if;

    subtotal := subtotal + product.price * item.quantity;
    if product.bundle_eligible then
      for bundle_index in 1..item.quantity loop
        bundle_prices := array_append(bundle_prices, product.price);
      end loop;
    end if;

    lines := lines || jsonb_build_array(jsonb_build_object(
      'product_id', product.id,
      'product_name_ar', product.name_ar,
      'product_name_en', product.name_en,
      'color_ar', product.color_ar,
      'color_en', product.color_en,
      'size', item.size,
      'quantity', item.quantity,
      'unit_price', product.price,
      'bundle_eligible', product.bundle_eligible
    ));
  end loop;

  select coalesce(array_agg(unit_price order by unit_price desc), array[]::numeric[])
  into bundle_prices
  from unnest(bundle_prices) as eligible(unit_price);
  bundle_units := coalesce(array_length(bundle_prices, 1), 0);
  if bundle_qty > 0 and bundle_units >= bundle_qty then
    if bundle_price < 0 then raise exception 'Bundle price setting is invalid'; end if;
    for bundle_group in 0..(bundle_units / bundle_qty - 1) loop
      bundle_total := 0;
      for bundle_index in 1..bundle_qty loop
        bundle_total := bundle_total + bundle_prices[bundle_group * bundle_qty + bundle_index];
      end loop;
      bundle_discount := bundle_discount + greatest(0, bundle_total - bundle_price);
    end loop;
  end if;

  discount_code := nullif(upper(trim(coalesce(p_discount_code, ''))), '');
  if discount_code is not null then
    select * into discount
    from public.discount_codes
    where code = discount_code
      and is_active
      and (starts_at is null or starts_at <= now())
      and (ends_at is null or ends_at > now())
      and (max_redemptions is null or redemption_count < max_redemptions);

    if not found then raise exception 'Discount code is invalid or unavailable'; end if;
    if subtotal - bundle_discount < discount.minimum_order then
      raise exception 'Order does not meet the discount minimum';
    end if;

    code_discount := least(
      subtotal - bundle_discount,
      case discount.discount_type
        when 'percent' then round((subtotal - bundle_discount) * discount.discount_value / 100, 2)
        else discount.discount_value
      end
    );
  end if;

  select price into shipping_cost
  from public.shipping_rates
  where id = p_governorate_id and is_active;
  after_discounts := subtotal - bundle_discount - code_discount;
  if free_shipping_from > 0 and after_discounts >= free_shipping_from then
    shipping_cost := 0;
  end if;
  total := after_discounts + shipping_cost;

  order_ref := 'NJ-' || to_char(now(), 'YYMMDD') || '-'
    || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
  insert into public.orders (
    order_ref, customer_name, customer_phone, governorate_id, delivery_address,
    subtotal, bundle_discount, code_discount, discount_code, shipping_cost, total
  ) values (
    order_ref, trim(p_customer_name), normalized_phone,
    p_governorate_id, trim(p_delivery_address), subtotal, bundle_discount,
    code_discount, discount_code, shipping_cost, total
  ) returning id into order_id;

  insert into public.order_items (
    order_id, product_id, product_name_ar, product_name_en, color_ar, color_en,
    size, quantity, unit_price, bundle_eligible
  )
  select
    order_id,
    line ->> 'product_id',
    line ->> 'product_name_ar',
    line ->> 'product_name_en',
    line ->> 'color_ar',
    line ->> 'color_en',
    line ->> 'size',
    (line ->> 'quantity')::integer,
    (line ->> 'unit_price')::numeric,
    (line ->> 'bundle_eligible')::boolean
  from jsonb_array_elements(lines) as entry(line);

  return jsonb_build_object(
    'order_id', order_id,
    'order_ref', order_ref,
    'status', 'pending',
    'items', lines,
    'subtotal', subtotal,
    'bundle_discount', bundle_discount,
    'code_discount', code_discount,
    'shipping_cost', shipping_cost,
    'total', total
  );
end;
$$;

revoke all on function public.create_pending_order(text, text, text, text, jsonb, text) from public;
grant execute on function public.create_pending_order(text, text, text, text, jsonb, text)
  to anon, authenticated;
revoke all on function public.apply_order_inventory_change() from public;

commit;
