export async function onRequestGet({ env, params }) {
  if (!env.DB || !env.MEDIA_BUCKET) return new Response('Not found.', { status: 404 });
  const slug = String(params.slug || '');
  if (!/^[a-z0-9-]{2,100}$/.test(slug)) return new Response('Not found.', { status: 404 });
  const row = await env.DB.prepare('SELECT cover_key FROM media_items WHERE slug=? AND published=1').bind(slug).first();
  if (!row?.cover_key) return new Response('Not found.', { status: 404 });
  const object = await env.MEDIA_BUCKET.get(row.cover_key);
  if (!object) return new Response('Not found.', { status: 404 });
  return new Response(object.body, { headers: {
    'Content-Type': object.httpMetadata?.contentType || 'image/webp',
    'Cache-Control': 'public, max-age=300',
    'X-Content-Type-Options': 'nosniff'
  }});
}
