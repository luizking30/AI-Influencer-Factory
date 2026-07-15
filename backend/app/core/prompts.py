LUNA_IDENTITY = "A 26-year-old Brazilian woman with long brown wavy hair and brown eyes, warm smile, natural skin texture, photorealistic professional photography"

SCENARIOS = {
    "gamer": {
        "positive": "A 26-year-old Brazilian woman with long brown wavy hair and brown eyes, smiling warmly at the camera, wearing a blue oversized hoodie with tech branding and black cargo pants, gaming headphones around neck, in a modern gaming setup with RGB lighting in blue and purple neon, multiple monitors, mechanical keyboard, cinematic lighting, photorealistic, highly detailed",
    },
    "casual": {
        "positive": "A 26-year-old Brazilian woman with long brown wavy hair and brown eyes, friendly smile, relaxed pose, wearing a white cotton t-shirt and blue jeans, minimalist silver necklace, in a bright minimalist living room with large windows, natural daylight, photorealistic, highly detailed",
    },
    "praia": {
        "positive": "A 26-year-old Brazilian woman with long brown wavy hair and brown eyes, warm smile, relaxed pose, wearing a light summer dress with sunglasses on head, on a sunny beach with palm trees and blue ocean, golden hour lighting, soft breeze, photorealistic, highly detailed",
    },
    "profissional": {
        "positive": "A 26-year-old Brazilian woman with long brown wavy hair and brown eyes, confident smile, professional pose, wearing a navy blue blazer and white shirt with elegant earrings, in a modern home office with clean desk and soft window light, professional lighting, photorealistic, highly detailed",
    },
}


def get_scenario_prompt(scenario: str) -> str | None:
    entry = SCENARIOS.get(scenario)
    if entry:
        return entry["positive"]
    return None
