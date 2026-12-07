import crypto from 'crypto';
import axios from 'axios';
import { generateImage } from '../services/aiService.js';
import { enhancePrompt, SAMPLE_PROMPTS } from '../services/promptEnhancer.js';
import { addHistoryItem, getHistoryItemById } from './historyController.js';

export async function handleGenerateImage(req, res) {
  try {
    const {
      prompt,
      style = 'photorealistic',
      aspectRatio = '1:1',
      negativePrompt = '',
      enhance = true,
      provider = 'pollinations',
      apiKey = '',
      hfToken = '',
      model = 'flux'
    } = req.body;

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid text prompt to generate an image.'
      });
    }

    const startTime = Date.now();
    const result = await generateImage({
      prompt: prompt.trim(),
      style,
      aspectRatio,
      negativePrompt: negativePrompt?.trim(),
      enhance,
      provider,
      apiKey,
      hfToken,
      model
    });

    const executionTimeMs = Date.now() - startTime;
    const imageId = `img_${crypto.randomUUID()}`;

    const newImageRecord = {
      id: imageId,
      prompt: prompt.trim(),
      finalPrompt: result.finalPrompt,
      style,
      aspectRatio,
      dimensions: result.dimensions,
      imageUrl: result.imageUrl,
      sourceUrl: result.sourceUrl || '',
      provider: result.provider,
      model: result.model,
      seed: result.seed,
      likes: 0,
      createdAt: new Date().toISOString()
    };

    // Save to gallery history
    addHistoryItem(newImageRecord);

    return res.status(200).json({
      success: true,
      data: newImageRecord,
      executionTimeMs
    });
  } catch (error) {
    console.error('Image generation controller error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'An unexpected error occurred during image generation.'
    });
  }
}

export function handleEnhancePrompt(req, res) {
  try {
    const { prompt, style = 'photorealistic' } = req.body;
    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ success: false, error: 'Prompt is required.' });
    }

    const enhanced = enhancePrompt(prompt, style);
    return res.json({
      success: true,
      enhancedPrompt: enhanced
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

export function handleGetRandomPrompt(req, res) {
  try {
    const randomIndex = Math.floor(Math.random() * SAMPLE_PROMPTS.length);
    const item = SAMPLE_PROMPTS[randomIndex];
    return res.json({
      success: true,
      data: item
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

export async function handleDownloadProxy(req, res) {
  try {
    const { url, id, filename = 'imagify-artwork.png' } = req.query;

    let targetUrl = url;
    if (!targetUrl && id) {
      const item = getHistoryItemById(id);
      if (item) {
        targetUrl = item.imageUrl || item.sourceUrl;
      }
    }

    if (!targetUrl) {
      return res.status(400).json({ success: false, error: 'Image URL or valid ID is required for download.' });
    }

    // If it's a data URI
    if (targetUrl.startsWith('data:')) {
      const matches = targetUrl.match(/^data:(.+?);base64,(.+)$/);
      if (matches) {
        const mimeType = matches[1];
        const buffer = Buffer.from(matches[2], 'base64');
        res.setHeader('Content-Type', mimeType);
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        return res.send(buffer);
      }
    }

    // Remote URL
    const response = await axios.get(targetUrl, {
      responseType: 'arraybuffer',
      timeout: 25000
    });

    const contentType = response.headers['content-type'] || 'image/jpeg';
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    return res.send(Buffer.from(response.data));
  } catch (err) {
    console.error('Download proxy failed:', err.message);
    return res.status(500).json({ success: false, error: 'Failed to download image proxy.' });
  }
}
