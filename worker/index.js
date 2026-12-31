// Optional, for Cloudflare: serves the site with security headers and sends www to your bare domain.

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'Permissions-Policy': 'interest-cohort=(), browsing-topics=(), geolocation=(), camera=(), microphone=(), payment=()',
};

function withSecurity(response) {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) headers.set(k, v);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// Your domain, without https:// or www
const APEX_HOST = 'your-domain.example';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (APEX_HOST && url.hostname === 'www.' + APEX_HOST) {
      url.hostname = APEX_HOST;
      return withSecurity(Response.redirect(url.toString(), 301));
    }

    return withSecurity(await env.ASSETS.fetch(request));
  },
};
