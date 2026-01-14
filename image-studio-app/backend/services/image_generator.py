# backend/services/image_generator.py

# Central image generation service.
# CURRENTLY returns a DUMMY image URL.
# LATER: replace with real OpenAI / Stability API call.

DUMMY_IMAGE_URL = "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg"

def generate_image_from_prompt(prompt: str) -> str:
    """
    TODO: Replace dummy implementation with real AI image generation.
    Example later: call OpenAI images API here with the prompt.
    """
    return DUMMY_IMAGE_URL


def edit_image_with_followup(original_prompt: str, follow_up: str) -> str:
    """
    TODO: Replace dummy implementation with real AI image EDIT.
    For now, just pretend we used (original_prompt + follow_up) to regenerate.
    """
    combined_prompt = f"{original_prompt}. {follow_up}"
    # In real version, call AI with combined_prompt.
    return DUMMY_IMAGE_URL
