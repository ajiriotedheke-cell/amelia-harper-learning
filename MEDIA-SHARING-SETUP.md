# Amelia Harper Kids — share-only media library (Cloudflare Pages + R2)

This feature is prepared on a separate branch. It is **not live** until the R2 bucket and D1 migration below are configured and the branch is reviewed/merged.

## What this adds

- A central media library at `/media.html`.
- Shareable item pages at `/media/<slug>` with Open Graph and Twitter preview metadata.
- Native mobile Share and Copy Link controls. Social platforms share the Amelia Harper page URL, not the underlying media object.
- A private R2 bucket binding called `MEDIA_BUCKET`; media objects are not exposed through public R2 URLs.
- Short-lived HMAC-signed playback URLs (30 minutes) for audio/video/image delivery through Pages Functions.
- Inline media presentation and no download links or download buttons.

## Cloudflare setup required before launch

1. Create a **private** Cloudflare R2 bucket, e.g. `amelia-harper-media`. Do not enable public bucket access or an r2.dev public URL.
2. In Cloudflare Pages → Settings → Functions → R2 bucket bindings, bind the bucket as `MEDIA_BUCKET`.
3. Add a Pages environment variable named `MEDIA_SIGNING_SECRET` containing a long random secret (at least 32 random bytes). Do not commit it to GitHub or put it in client-side JavaScript.
4. Add a D1 migration using the SQL below.
5. Upload approved original media to the private R2 bucket using the object keys recorded in D1. Use content types such as `audio/mpeg`, `video/mp4`, `image/webp`.
6. Publish each media record by setting `published=1`. The media list endpoint only returns published records.
7. Test playback and sharing on Android, iOS, desktop, and social preview debuggers before promoting the branch.

## D1 migration

```sql
CREATE TABLE IF NOT EXISTS media_items (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  kind TEXT NOT NULL CHECK(kind IN ('audio','video','image')),
  object_key TEXT NOT NULL,
  cover_key TEXT,
  mime_type TEXT NOT NULL,
  duration_label TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 100,
  published INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_media_items_published_order ON media_items(published, sort_order);
```

## Seed the existing bedtime story after its MP3 and cover are uploaded to R2

Use object keys `audio/tumi-and-the-little-star.mp3` and `covers/tumi-little-star-cover.webp` (or update the SQL to match the exact keys you upload):

```sql
INSERT INTO media_items
(slug,title,description,kind,object_key,cover_key,mime_type,duration_label,sort_order,published)
VALUES
('tumi-and-the-little-star','Tumi and the Little Star',
 'A gentle bedtime listening adventure from Amelia Harper Kids.',
 'audio','audio/tumi-and-the-little-star.mp3','covers/tumi-little-star-cover.webp',
 'audio/mpeg','Audio story',1,1);
```

## Adding future media

Insert one row per approved song, story, video or artwork. Use unique lowercase hyphenated slugs. Keep `published=0` until the R2 object and cover are present and playback has been tested.

## Security and limitations

- R2 is private; the media endpoint streams an object only after checking a time-limited HMAC signature.
- Playback URLs expire after 30 minutes. Refreshing the item page issues a new playback URL.
- Browser controlsList and context-menu suppression are deterrents, not DRM. A visitor can still record playback or inspect media delivered to their browser. No public web player can guarantee that a displayed image or playable audio/video is impossible to capture.
- This implementation does not yet include an authenticated media upload UI. Upload through the Cloudflare dashboard or a controlled private workflow; never upload from an unauthenticated public endpoint.
- Social preview crawlers see page metadata and artwork. The raw R2 object key is never placed in the shared URL.
- The legacy public repository copy of the Tumi MP3 remains accessible until it is removed from the public static assets after the private R2 copy has been verified. The new player does not use that legacy public URL.
- If Cloudflare Access is already configured for admin paths, keep it. The public media item pages must remain accessible to recipients of shared links.
