export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': 'https://ampul.pages.dev',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          },
        });
      }
      if (request.method !== 'POST') {
        return Response.json({ detail: 'Method Not Allowed' }, { status: 405 });
      }
      try {
        const body = await request.json();
        const hp = String(body.website_hp || '').trim();
        if (hp) {
          return Response.json({ status: 'ignored', ref_code: 'AMP-HP-0' }, { status: 200 });
        }
        const email = String(body.work_email || '').trim();
        const message = String(body.message || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || message.length < 5) {
          return Response.json({ detail: 'Valid work_email and inquiry message required.' }, { status: 422 });
        }
        const refCode = `AMP-CF-${Date.now().toString(36).toUpperCase()}`;
        const lead = {
          ref_code: refCode,
          received_at_utc: new Date().toISOString(),
          work_email: email.slice(0, 140),
          organization: String(body.organization || '').slice(0, 140),
          modality: String(body.modality || '').slice(0, 90),
          program_ref: String(body.program_ref || '').slice(0, 160),
          inquiry_type: String(body.inquiry_type || '').slice(0, 120),
          message: message.slice(0, 2000),
          country: request.headers.get('cf-ipcountry') || 'XX',
        };
        if (env.AMPUL_LEADS) {
          await env.AMPUL_LEADS.put(`lead:${Date.now()}:${refCode}`, JSON.stringify(lead), {
            metadata: { email: lead.work_email, org: lead.organization, ref: refCode },
          });
        }
        return Response.json({
          status: 'accepted',
          ref_code: refCode,
          stored_in_kv: Boolean(env.AMPUL_LEADS),
        }, { status: 200 });
      } catch (err) {
        return Response.json({ detail: 'Invalid JSON inquiry payload.' }, { status: 400 });
      }
    }

    if (url.pathname === '/api/leads') {
      const provided = request.headers.get('x-ampul-key') || '';
      if (!env.AMPUL_INBOX_KEY || provided !== env.AMPUL_INBOX_KEY) {
        return Response.json({ detail: 'Unauthorized' }, { status: 401 });
      }
      if (!env.AMPUL_LEADS) {
        return Response.json({ leads: [], warning: 'AMPUL_LEADS KV not bound' }, { status: 200 });
      }
      const listing = await env.AMPUL_LEADS.list({ prefix: 'lead:', limit: 50 });
      const leads = [];
      for (const k of listing.keys) {
        const val = await env.AMPUL_LEADS.get(k.name, { type: 'json' });
        if (val) leads.push(val);
      }
      leads.sort((a, b) => String(b.received_at_utc || '').localeCompare(String(a.received_at_utc || '')));
      return Response.json({ count: leads.length, leads }, { status: 200 });
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('X-Frame-Options', 'SAMEORIGIN');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
