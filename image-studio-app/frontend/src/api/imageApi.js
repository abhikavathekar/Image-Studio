// src/api/imageApi.js

//const BASE_URL = "http://localhost:5000/api/images";
const BASE_URL = "http://10.149.151.39:5000/api/images";
/**
 * Generate an image from text prompt.
 * Expects backend route: POST /api/images/generate
 * Body: { model, aspect_ratio, size, prompt }
 */
export async function generateImage({ model, aspectRatio, size, prompt }) {
  const res = await fetch(`${BASE_URL}/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include", // matches supports_credentials=True in Flask CORS [web:270]
    body: JSON.stringify({
      model,
      aspect_ratio: aspectRatio,
      size,
      prompt,
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Generation failed");
  }
  // backend should return { id, url, model, prompt, aspect_ratio, size }
  return data;
}

/**
 * Edit an existing image using a new prompt (img2img).
 * Expects backend route: POST /api/images/edit
 * Body: { image: dataUrl, prompt }
 */
export async function editImage({ image, prompt }) {
  const res = await fetch(`${BASE_URL}/edit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include", // keep consistent with CORS config [web:270]
    body: JSON.stringify({
      image,
      prompt,
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Edit failed");
  }
  // backend returns { url, model, prompt }
  return data;
}
