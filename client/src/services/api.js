import axios from 'axios';

// When running with Vite proxy, '/api' routes directly to backend http://localhost:5000
const API_BASE = '/api';

const client = axios.create({
  baseURL: API_BASE,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const api = {
  // Generate Image
  async generate(data) {
    const response = await client.post('/images/generate', data);
    return response.data;
  },

  // AI Prompt Enhancer
  async enhancePrompt(prompt, style = 'photorealistic') {
    const response = await client.post('/images/enhance', { prompt, style });
    return response.data;
  },

  // Random sample prompt
  async getRandomPrompt() {
    const response = await client.get('/images/random-prompt');
    return response.data;
  },

  // Fetch gallery history
  async getHistory(params = {}) {
    const response = await client.get('/history', { params });
    return response.data;
  },

  // Like an image
  async likeImage(id) {
    const response = await client.post(`/history/like/${id}`);
    return response.data;
  },

  // Delete an image
  async deleteImage(id) {
    const response = await client.delete(`/history/${id}`);
    return response.data;
  },

  // Server health status
  async checkHealth() {
    const response = await client.get('/health');
    return response.data;
  }
};
