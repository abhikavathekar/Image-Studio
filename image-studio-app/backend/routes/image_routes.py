# backend/routes/image_routes.py
import time
from flask import Blueprint, request, jsonify
from huggingface_hub import InferenceClient
from PIL import Image
import io
import base64
import os

image_bp = Blueprint("images", __name__)

HF_TOKEN = os.environ.get("HF_TOKEN")
HF_MODEL = "stabilityai/stable-diffusion-xl-base-1.0"

client = InferenceClient(
    provider="nscale",
    api_key=HF_TOKEN,
)

# NEW: /generate route
@image_bp.post("/generate")
def generate_image():
    if not HF_TOKEN:
        return jsonify({"error": "HF_TOKEN not configured"}), 500

    data = request.get_json() or {}
    prompt = (data.get("prompt") or "").strip()
    aspect_ratio = data.get("aspect_ratio", "1:1")
    size = data.get("size", "1024x1024")

    if not prompt:
        return jsonify({"error": "Prompt is required"}), 400

    try:
        img = client.text_to_image(
            prompt,
            model=HF_MODEL,
        )
    except Exception as e:
        return jsonify({"error": str(e)}), 502

    buf = io.BytesIO()
    img.convert("RGB").save(buf, format="PNG")
    image_bytes = buf.getvalue()
    b64 = base64.b64encode(image_bytes).decode("ascii")
    data_url = f"data:image/png;base64,{b64}"

    return jsonify(
        {
            "id": int(time.time() * 1000),
            "url": data_url,
            "model": HF_MODEL,
            "aspect_ratio": aspect_ratio,
            "size": size,
            "prompt": prompt,
        }
    )

# ... your existing /generate route stays unchanged ...

@image_bp.post("/edit")
def edit_image():
    """
    Body: {
      "image": "data:image/png;base64,...",  # existing image (not used by provider)
      "prompt": "add a red car on the road"  # edit description
    }
    """
    if not HF_TOKEN:
        return jsonify({"error": "HF_TOKEN not configured"}), 500

    data = request.get_json() or {}
    edit_prompt = (data.get("prompt") or "").strip()
    if not edit_prompt:
        return jsonify({"error": "Edit prompt is required"}), 400

    # Optionally include original idea in the prompt for consistency
    base_prompt = (data.get("base_prompt") or "").strip()
    final_prompt = (
        f"{base_prompt}. {edit_prompt}" if base_prompt else edit_prompt
    )

    try:
        img = client.text_to_image(
            final_prompt,
            model=HF_MODEL,
        )
    except Exception as e:
        return jsonify({"error": str(e)}), 502

    buf = io.BytesIO()
    img.convert("RGB").save(buf, format="PNG")
    edited_bytes = buf.getvalue()
    edited_b64 = base64.b64encode(edited_bytes).decode("ascii")
    data_url = f"data:image/png;base64,{edited_b64}"

    return jsonify(
        {
            "url": data_url,
            "model": HF_MODEL,
            "prompt": final_prompt,
        }
    )
