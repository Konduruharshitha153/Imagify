/**
 * Prompt Enhancer Service
 * Expands basic user prompts with cinematic detail, lighting, atmosphere, and artistic style keywords.
 */

const STYLE_MODIFIERS = {
  photorealistic: [
    "8k resolution", "shot on 35mm lens", "f/1.8 aperture", "photorealistic", 
    "hyper-detailed skin texture", "natural volumetric lighting", "depth of field", 
    "masterpiece photography", "RAW photo"
  ],
  cyberpunk: [
    "cyberpunk aesthetic", "neon glowing cyan and magenta lights", "rain-slicked reflective surfaces", 
    "holographic displays", "gritty futuristic city", "steampunk mechanical accents", 
    "octane render", "cinematic atmosphere"
  ],
  anime: [
    "Makoto Shinkai style", "Studio Ghibli aesthetic", "vibrant anime illustration", 
    "cel shaded", "detailed digital art", "ethereal sky and clouds", "golden hour backlight", 
    "trending on ArtStation"
  ],
  fantasy: [
    "high fantasy epic art", "mystical ethereal glow", "ancient runes and magical particles", 
    "intricate ornate armor", "dramatic lighting", "Greg Rutkowski style", "concept art", 
    "mythological ambiance"
  ],
  cinematic_3d: [
    "Pixar and Disney 3D style", "subsurface scattering", "soft raytraced lighting", 
    "cute expressive character design", "rendered in Blender 3D", "Unreal Engine 5", 
    "smooth volumetric shading"
  ],
  minimalist: [
    "clean minimalist design", "flat vector illustration", "bold harmonious color palette", 
    "negative space balance", "modern graphic design", "elegant geometric silhouettes", "Dribbble trending"
  ],
  oil_painting: [
    "classical oil painting on canvas", "visible textured impasto brushstrokes", "chiaroscuro lighting", 
    "Rembrandt inspired", "rich deep pigments", "fine art gallery piece"
  ],
  vaporwave: [
    "retro 80s synthwave", "lo-fi aesthetic", "sunset grid horizon", "glitch VHS texture", 
    "neon pastel gradient", "nostalgic retro-futurism"
  ]
};

const LIGHTING_MODIFIERS = [
  "golden hour warm sunlight",
  "dramatic cinematic rim lighting",
  "moody atmospheric fog and volumetric rays",
  "bioluminescent soft neon glow",
  "studio softbox key lighting"
];

const COMPOSITION_MODIFIERS = [
  "dynamic wide angle composition",
  "rule of thirds cinematic framing",
  "intimate close-up macro perspective",
  "sweeping panoramic vista"
];

export function enhancePrompt(prompt, style = 'photorealistic') {
  if (!prompt || typeof prompt !== 'string') {
    return prompt || '';
  }

  const cleanPrompt = prompt.trim();
  const styleKeywords = STYLE_MODIFIERS[style] || STYLE_MODIFIERS.photorealistic;
  
  // Pick 3-4 random style keywords to keep it organic
  const pickedStyle = styleKeywords.slice(0, 4).join(", ");
  const randomLighting = LIGHTING_MODIFIERS[Math.floor(Math.random() * LIGHTING_MODIFIERS.length)];
  const randomComposition = COMPOSITION_MODIFIERS[Math.floor(Math.random() * COMPOSITION_MODIFIERS.length)];

  return `${cleanPrompt}, ${pickedStyle}, ${randomLighting}, ${randomComposition}, 8k ultra-detailed`;
}

export const SAMPLE_PROMPTS = [
  {
    prompt: "A mystical neon-lit owl perched on a crystal branch in an enchanted bioluminescent forest",
    style: "fantasy",
    aspectRatio: "1:1"
  },
  {
    prompt: "Futuristic Tokyo street in the year 2099 with flying speeders, neon billboards, and rain reflections",
    style: "cyberpunk",
    aspectRatio: "16:9"
  },
  {
    prompt: "A cozy alpine cabin surrounded by golden autumn trees with snow-capped mountain peaks in the distance",
    style: "photorealistic",
    aspectRatio: "16:9"
  },
  {
    prompt: "A cute baby dragon wearing tiny explorer goggles and a leather backpack reading a treasure map",
    style: "cinematic_3d",
    aspectRatio: "1:1"
  },
  {
    prompt: "A samurai warrior meditating under a cherry blossom tree as pink petals drift across a tranquil pond",
    style: "anime",
    aspectRatio: "9:16"
  },
  {
    prompt: "A retro-futuristic astronaut standing on a purple dune planet with twin moons and rings",
    style: "vaporwave",
    aspectRatio: "16:9"
  }
];
