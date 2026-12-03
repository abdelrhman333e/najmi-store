// Vercel Web Analytics initialization
// This script loads and initializes Vercel Analytics for the site
(function() {
  'use strict';
  
  // Vercel Analytics script will be automatically injected by Vercel when deployed
  // For local development, this provides a placeholder
  window.va = window.va || function () { 
    (window.vaq = window.vaq || []).push(arguments); 
  };
  
  // Load the analytics script
  var script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/insights/script.js';
  document.head.appendChild(script);
})();
