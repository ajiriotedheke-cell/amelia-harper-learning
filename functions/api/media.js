export async function onRequestGet({ env }) {
  if (!env.DB) return Response.json({ error: 'Media library is not configured.' }, { status: 503 });
  const rows = await env.DB.prepare("SELECT slug,title,description,kind,cover_key,duration_label FROM media_items WHERE published=1 ORDER BY sort_order ASC, title COLLATE NOCASE ASC").all();
  const items = (rows.results || []).map(row => ({
    slug: row.slug, title: row.title, description: row.description || '',
    kind: row.kind, coverUrl: row.cover_key ? `/api/media-cover/${encodeURIComponent(row.slug)}` : '/assets/images/amelia-harper-banner.png',
    duration: row.duration_label || '', shareUrl: `https://ameliaharperkids.com/media/${encodeURIComponent(row.slug)}`
  }));
  return Response.json({ items }, { headers: { 'Cache-Control': 'public, max-age=60' } });
}
