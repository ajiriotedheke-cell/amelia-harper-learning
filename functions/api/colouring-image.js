const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

export async function onRequestPost({ request, env }) {
  if (!env.OPENAI_API_KEY) return json({ error: "Picture creation is not configured yet. Please ask the site administrator to finish setup." }, 503);
  const contentType = request.headers.get("content-type") || "";
  const isUpload = contentType.includes("multipart/form-data");
  let prompt = "";
  let imageFile = null;

  try {
    if (isUpload) {
      const form = await request.formData();
      imageFile = form.get("image");
      prompt = String(form.get("prompt") || "");
      if (!(imageFile instanceof File)) return json({ error: "Please choose an image to upload." }, 400);
      if (!["image/png", "image/jpeg", "image/webp"].includes(imageFile.type)) return json({ error: "Please upload a PNG, JPG or WebP image." }, 415);
      if (imageFile.size > 5 * 1024 * 1024) return json({ error: "That image is larger than 5 MB. Please choose a smaller image." }, 413);
    } else {
      const body = await request.json();
      prompt = String(body.prompt || "").trim();
      if (prompt.length < 3 || prompt.length > 300) return json({ error: "Please enter a picture description between 3 and 300 characters." }, 400);
    }

    const safePrompt = imageFile
      ? prompt
      : "Create a single printable children's colouring-book page based on this idea: " + prompt + ". Black ink line art only on a pure white background. Thick, smooth, clean, closed outlines; large simple enclosed areas for young children to colour; friendly age-appropriate subject; centred composition; no colour, no grey shading, no gradients, no words, no letters, no watermark, no border.";

    const headers = { authorization: "Bearer " + env.OPENAI_API_KEY };
    let upstream;
    if (imageFile) {
      const form = new FormData();
      form.append("model", "gpt-image-2.5-sunburst");
      form.append("prompt", prompt);
      form.append("size", "1024x1024");
      form.append("quality", "low");
      form.append("image[]", imageFile, imageFile.name || "upload.png");
      upstream = await fetch("https://api.openai.com/v1/images/edits", { method: "POST", headers, body: form });
    } else {
      upstream = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: { ...headers, "content-type": "application/json" },
        body: JSON.stringify({ model: "gpt-image-2.5-flare", prompt: safePrompt, n: 1, size: "1024x1024", quality: "low", output_format: "png" })
      });
    }
    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = result.error?.message || "The image service could not complete that request.";
      return json({ error: message.slice(0, 260) }, upstream.status === 429 ? 429 : 502);
    }
    const image = result.data?.[0]?.b64_json;
    if (!image) return json({ error: "The image service did not return a picture. Please try again." }, 502);
    return json({ image, mimeType: "image/png" });
  } catch (error) {
    return json({ error: "Something went wrong while preparing the picture. Please try again." }, 500);
  }
}
