# Magic Colouring Studio — deployment setup

The colouring page uses a Cloudflare Pages Function at `/api/colouring-image`. The function keeps the image-provider key on the server; the browser never receives it.

## Required one-time setup

1. Create an OpenAI API key in the OpenAI developer platform. API usage is billed separately from a ChatGPT subscription.
2. In the Cloudflare dashboard, open the Pages project serving `ameliaharperkids.com`.
3. Open **Settings → Variables and Secrets** (or the Functions environment variables section).
4. Add a secret named `OPENAI_API_KEY` and paste the API key as its value.
5. Redeploy the latest Pages deployment after adding the secret.

Do not put the key in website JavaScript, HTML, GitHub files, or a public environment variable.

## What the feature does

- Text descriptions are sent to the server function and generated as printable black-and-white line art.
- PNG, JPEG and WebP uploads up to 5 MB are sent to the same server function for conversion to line art.
- The browser colours enclosed regions locally; it supports reset, up to eight undo steps, PNG/SVG download and printing.
- Uploaded pictures are processed for the request and are not saved to a site account or gallery.

## Cost and child-safety notes

Image generation and image editing are paid API operations. Set a billing budget and usage alerts in the API account before enabling the feature publicly. The endpoint does not expose the API key, but a public endpoint can still receive repeated requests; before promoting this feature widely, configure Cloudflare rate limiting or a suitable abuse-prevention rule for `/api/colouring-image`.

Ask children to use the feature with a parent or caregiver. Do not upload private, sensitive or identifying photographs. Review the generated pictures before printing or sharing them.
