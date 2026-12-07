import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, '../data/history.json');

// In-memory cache + file sync helper
let memoryHistory = [];

function loadHistory() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      memoryHistory = JSON.parse(raw);
    } else {
      memoryHistory = [];
    }
  } catch (err) {
    console.error('Error reading history file:', err.message);
    memoryHistory = [];
  }
}

function saveHistory() {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(memoryHistory, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing history file:', err.message);
  }
}

// Initial load
loadHistory();

export function addHistoryItem(item) {
  // Add newest item to the top
  memoryHistory.unshift(item);
  // Keep up to 100 items
  if (memoryHistory.length > 100) {
    memoryHistory = memoryHistory.slice(0, 100);
  }
  saveHistory();
  return item;
}

export function getAllHistory(req, res) {
  try {
    const { style, search, limit = 50, sort = 'recent' } = req.query;
    let list = [...memoryHistory];

    if (style && style !== 'all') {
      list = list.filter(item => item.style?.toLowerCase() === style.toLowerCase());
    }

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(item => 
        item.prompt?.toLowerCase().includes(q) || 
        item.finalPrompt?.toLowerCase().includes(q)
      );
    }

    if (sort === 'likes') {
      list.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    } else {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    const parsedLimit = parseInt(limit, 10) || 50;
    return res.json({
      success: true,
      total: list.length,
      data: list.slice(0, parsedLimit)
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export function toggleLike(req, res) {
  try {
    const { id } = req.params;
    const item = memoryHistory.find(i => i.id === id);
    if (!item) {
      return res.status(404).json({ success: false, error: 'Image not found' });
    }

    item.likes = (item.likes || 0) + 1;
    saveHistory();

    return res.json({ success: true, likes: item.likes });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export function deleteHistoryItem(req, res) {
  try {
    const { id } = req.params;
    const initialLen = memoryHistory.length;
    memoryHistory = memoryHistory.filter(i => i.id !== id);

    if (memoryHistory.length === initialLen) {
      return res.status(404).json({ success: false, error: 'Image not found' });
    }

    saveHistory();
    return res.json({ success: true, message: 'Image deleted from history' });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export function getHistoryItemById(id) {
  return memoryHistory.find(i => i.id === id);
}
