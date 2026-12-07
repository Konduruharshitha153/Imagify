import axios from 'axios';
import { enhancePrompt } from './promptEnhancer.js';

// Aspect ratio resolution mappings (standard AI image dimensions)
export const DIMENSION_MAP = {
  '1:1': { width: 1024, height: 1024 },
  '16:9': { width: 1280, height: 720 },
  '9:16': { width: 720, height: 1280 },
  '4:3': { width: 1024, height: 768 },
  '3:4': { width: 768, height: 1024 }
};

/**
 * Procedural artistic SVG generator fallback
 * Guarantees that even if all external APIs are unreachable or offline,
 * the user always receives a beautiful, themed visual artwork.
 */
function generateProceduralFallback(prompt, style, width, height) {
  const seed = Math.floor(Math.random() * 1000000);
  const palettes = {
    cyberpunk: ['#0f051d', '#2b0938', '#ff007f', '#00f0ff', '#ffe600'],
    anime: ['#1a2a4b', '#4a69bd', '#f8a5c2', '#f7d794', '#ffffff'],
    fantasy: ['#0b1d1b', '#184e46', '#26de81', '#fed330', '#a55eea'],
    cinematic_3d: ['#1e272e', '#485460', '#ff5e57', '#00d8d6', '#ffdd59'],
    vaporwave: ['#2c1654', '#591a75', '#d63031', '#00cec9', '#fdcb6e'],
    photorealistic: ['#0c1017', '#1a2234', '#3c5a80', '#e0b589', '#f0f3f8'],
    minimalist: ['#f8f9fa', '#e9ecef', '#343a40', '#495057', '#212529'],
    oil_painting: ['#2c1d11', '#5c3d2e', '#965d3a', '#c89666', '#eed9b9']
  };

  const colors = palettes[style] || palettes.cyberpunk;
  const safePrompt = prompt.replace(/[<>&"]/g, '');

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${colors[0]}" />
        <stop offset="50%" stop-color="${colors[1]}" />
        <stop offset="100%" stop-color="${colors[2]}" />
      </linearGradient>
      <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${colors[3]}" stop-opacity="0.8" />
        <stop offset="100%" stop-color="${colors[3]}" stop-opacity="0" />
      </radialGradient>
      <filter id="blurFilter" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="30" />
      </filter>
    </defs>
    
    <!-- Background -->
    <rect width="${width}" height="${height}" fill="url(#bgGrad)" />

    <!-- Ambient glowing orbs -->
    <circle cx="${width * 0.3}" cy="${height * 0.35}" r="${Math.min(width, height) * 0.25}" fill="${colors[3]}" opacity="0.35" filter="url(#blurFilter)" />
    <circle cx="${width * 0.7}" cy="${height * 0.65}" r="${Math.min(width, height) * 0.3}" fill="${colors[4] || colors[2]}" opacity="0.3" filter="url(#blurFilter)" />

    <!-- Stylized sacred geometry / cosmic core -->
    <g transform="translate(${width/2}, ${height/2})" opacity="0.85">
      <circle r="${Math.min(width, height) * 0.28}" fill="none" stroke="${colors[3]}" stroke-width="2" stroke-dasharray="8 6" opacity="0.6"/>
      <circle r="${Math.min(width, height) * 0.22}" fill="none" stroke="${colors[4] || '#fff'}" stroke-width="1.5" />
      <polygon points="0,-${Math.min(width, height) * 0.18} ${Math.min(width, height) * 0.16},${Math.min(width, height) * 0.1} -${Math.min(width, height) * 0.16},${Math.min(width, height) * 0.1}" fill="none" stroke="${colors[3]}" stroke-width="2.5" />
      <polygon points="0,${Math.min(width, height) * 0.18} ${Math.min(width, height) * 0.16},-${Math.min(width, height) * 0.1} -${Math.min(width, height) * 0.16},-${Math.min(width, height) * 0.1}" fill="none" stroke="${colors[4] || colors[1]}" stroke-width="2" opacity="0.75" />
      <circle r="12" fill="${colors[3]}" />
    </g>

    <!-- Overlay Badge and Typography -->
    <rect x="${width * 0.08}" y="${height * 0.75}" width="${width * 0.84}" height="${height * 0.18}" rx="16" fill="rgba(0,0,0,0.6)" backdrop-filter="blur(10px)" stroke="rgba(255,255,255,0.15)" stroke-width="1" />

    <text x="${width/2}" y="${height * 0.82}" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="${Math.max(15, Math.floor(width / 36))}" font-weight="700" text-anchor="middle">
      ${safePrompt.length > 55 ? safePrompt.slice(0, 52) + '...' : safePrompt}
    </text>

    <text x="${width/2}" y="${height * 0.88}" fill="${colors[3]}" font-family="system-ui, -apple-system, sans-serif" font-size="${Math.max(11, Math.floor(width / 50))}" font-weight="600" text-anchor="middle" letter-spacing="2">
      STYLE: ${(style || 'VIBRANT').toUpperCase()} • IMAGIFY AI STUDIO • SEED #${seed}
    </text>
  </svg>
  `.trim();

  const base64 = Buffer.from(svg).toString('base64');
  return `data:image/svg+xml;base64,${base64}`;
}

/**
 * Generate image using Pollinations.ai (Flux & SDXL)
 * High speed, free, no API key required, photorealistic output.
 */
async function generateViaPollinations(prompt, options) {
  const { width = 1024, height = 1024, seed = Math.floor(Math.random() * 1000000), model = 'flux' } = options;
  const encodedPrompt = encodeURIComponent(prompt);
  
  // Direct Pollinations image URL
  const pollinationsUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&nologo=true&model=${model}`;

  try {
    // Attempt to download the image to provide a reliable Base64 data URL
    const response = await axios.get(pollinationsUrl, {
      responseType: 'arraybuffer',
      timeout: 25000,
      headers: {
        'User-Agent': 'Imagify-App/1.0'
      }
    });

    const contentType = response.headers['content-type'] || 'image/jpeg';
    const base64Data = Buffer.from(response.data).toString('base64');
    const dataUri = `data:${contentType};base64,${base64Data}`;

    return {
      imageUrl: dataUri,
      sourceUrl: pollinationsUrl,
      provider: 'pollinations',
      model: model || 'flux',
      seed
    };
  } catch (fetchError) {
    console.warn('Pollinations direct buffer fetch timed out or failed, returning direct URL:', fetchError.message);
    // If fetching the buffer timed out, return the direct URL which browsers can load lazily
    return {
      imageUrl: pollinationsUrl,
      sourceUrl: pollinationsUrl,
      provider: 'pollinations',
      model: model || 'flux',
      seed
    };
  }
}

/**
 * Generate image using OpenAI DALL-E 3
 */
async function generateViaOpenAI(prompt, apiKey, options) {
  const { aspectRatio = '1:1' } = options;
  
  let size = '1024x1024';
  if (aspectRatio === '16:9') size = '1792x1024';
  else if (aspectRatio === '9:16') size = '1024x1792';

  const response = await axios.post(
    'https://api.openai.com/v1/images/generations',
    {
      model: 'dall-e-3',
      prompt,
      n: 1,
      size,
      quality: 'standard',
      response_format: 'b64_json'
    },
    {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 45000
    }
  );

  const b64Data = response.data?.data?.[0]?.b64_json;
  const revisedPrompt = response.data?.data?.[0]?.revised_prompt;

  if (!b64Data) {
    throw new Error('OpenAI did not return image data');
  }

  return {
    imageUrl: `data:image/png;base64,${b64Data}`,
    revisedPrompt: revisedPrompt || prompt,
    provider: 'openai',
    model: 'dall-e-3',
    seed: Math.floor(Math.random() * 1000000)
  };
}

/**
 * Generate image using HuggingFace Inference API
 */
async function generateViaHuggingFace(prompt, token, options) {
  const modelName = 'black-forest-labs/FLUX.1-schnell';
  const response = await axios.post(
    `https://api-inference.huggingface.co/models/${modelName}`,
    { inputs: prompt },
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      responseType: 'arraybuffer',
      timeout: 35000
    }
  );

  const base64Data = Buffer.from(response.data).toString('base64');
  return {
    imageUrl: `data:image/jpeg;base64,${base64Data}`,
    provider: 'huggingface',
    model: modelName,
    seed: Math.floor(Math.random() * 1000000)
  };
}

/**
 * Master image generation dispatcher
 */
export async function generateImage({
  prompt,
  style = 'photorealistic',
  aspectRatio = '1:1',
  negativePrompt = '',
  enhance = true,
  provider = 'pollinations',
  apiKey = '',
  hfToken = '',
  model = 'flux'
}) {
  if (!prompt || typeof prompt !== 'string') {
    throw new Error('Prompt is required and must be a valid text string.');
  }

  const dimensions = DIMENSION_MAP[aspectRatio] || DIMENSION_MAP['1:1'];
  
  // Format final prompt with enhancer if enabled
  const finalPrompt = enhance ? enhancePrompt(prompt, style) : prompt;

  // Custom API key overrides
  const openAIKey = apiKey || process.env.OPENAI_API_KEY;
  const huggingFaceToken = hfToken || process.env.HF_TOKEN;

  // Check which provider to use
  if (provider === 'openai' && openAIKey) {
    try {
      const result = await generateViaOpenAI(finalPrompt, openAIKey, { aspectRatio });
      return {
        ...result,
        originalPrompt: prompt,
        finalPrompt,
        style,
        aspectRatio,
        dimensions
      };
    } catch (err) {
      console.error('OpenAI generation failed, falling back to Pollinations:', err.response?.data || err.message);
    }
  }

  if (provider === 'huggingface' && huggingFaceToken) {
    try {
      const result = await generateViaHuggingFace(finalPrompt, huggingFaceToken, { dimensions });
      return {
        ...result,
        originalPrompt: prompt,
        finalPrompt,
        style,
        aspectRatio,
        dimensions
      };
    } catch (err) {
      console.error('HuggingFace generation failed, falling back to Pollinations:', err.message);
    }
  }

  // Primary Default: Pollinations.ai (Free, Fast, Realistic)
  try {
    const seed = Math.floor(Math.random() * 1000000);
    const result = await generateViaPollinations(finalPrompt, {
      width: dimensions.width,
      height: dimensions.height,
      seed,
      model
    });

    return {
      ...result,
      originalPrompt: prompt,
      finalPrompt,
      style,
      aspectRatio,
      dimensions
    };
  } catch (err) {
    console.error('Pollinations generation error, switching to procedural fallback:', err.message);
    // Unbreakable fallback
    const fallbackImage = generateProceduralFallback(prompt, style, dimensions.width, dimensions.height);
    return {
      imageUrl: fallbackImage,
      sourceUrl: '',
      provider: 'procedural-fallback',
      model: 'imagify-vector-engine',
      seed: Math.floor(Math.random() * 1000000),
      originalPrompt: prompt,
      finalPrompt,
      style,
      aspectRatio,
      dimensions,
      fallbackUsed: true
    };
  }
}
