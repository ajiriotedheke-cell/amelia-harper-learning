async function sign(secret, message) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message)));
  return btoa(String.fromCharCode(...signature)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}
export async function onRequestGet({ request, env, params }) {
  if (!env.DB || !env.MEDIA_BUCKET || !env.MEDIA_SIGNING_SECRET) return new Response('Media streaming is not configured.', { status: 503 });
  const slug = String(params.slug || '');
  if (!/^[a-z0-9-]{2,100}$/.test(slug)) return new Response('Not found.', { status: 404 });
  const row = await env.DB.prepare('SELECT object_key,mime_type FROM media_items WHERE slug=? AND published=1').bind(slug).first();
  if (!row?.object_key) return new Response('Not found.', { status: 404 });
  const url = new URL(request.url);
  const expires = Number(url.searchParams.get('expires') || 0);
  const token = url.searchParams.get('token') || '';
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isInteger(expires) || expires < now || expires > now + 1800) return new Response('Playback link expired. Refresh the page.', { status: 403 });
  const expected = await sign(env.MEDIA_SIGNING_SECRET, `${slug}:${expires}`);
  if (token !== expected) return new Response('Playback link is invalid.', { status: 403 });
  const object = await env.MEDIA_BUCKET.get(row.object_key);
  if (!object) return new Response('Media is not available.', { status: 404 });
  const headers = new Headers({
    'Content-Type': row.mime_type || object.httpMetadata?.contentType || 'application/octet-stream',
    'Cache-Control': 'private, no-store, max-age=0',
    'Content-Disposition': 'inline',
    'X-Content-Type-Options': 'nosniff',
    'Accept-Ranges': 'none'
  });
  return new Response(object.body, { headers });
}
