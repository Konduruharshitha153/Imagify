# 🌟 Imagify — AI-Powered Text-to-Image Generator

> A production-ready, full-stack web application that transforms user text prompts into stunning, photorealistic, and stylized AI-generated images using cutting-edge diffusion models.

---

## 📸 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js 18, Vite, Tailwind CSS, Lucide Icons, Canvas Confetti |
| **Backend** | Node.js, Express.js, Axios, Dotenv, CORS |
| **AI Integration** | Pollinations.ai (Flux & SDXL - Free, No Key Required), OpenAI DALL-E 3 API (Optional), HuggingFace Inference (Optional) |
| **Storage** | Persistent JSON gallery store with in-memory caching |

---

## 🚀 Key Features

- **⚡ Instant AI Image Synthesis**: Type any concept and generate vivid artwork in seconds. Powered by the open Flux/SDXL diffusion model pipeline right out of the box with zero required credit cards or API keys.
- **🪄 Magic AI Prompt Enhancer**: Click the **Magic Enhance** button to expand simple prompts (e.g., *"a cyber fox"*) with professional camera lens settings, volumetric lighting, raytracing, and 8K masterwork keywords.
- **🎨 8+ Curated Artistic Styles**:
  - *Photorealistic* (35mm lens, 8K, RAW photo)
  - *Cyberpunk* (Neon lights, holographic displays, rain-slicked city)
  - *Anime & Ghibli* (Makoto Shinkai style, vibrant skies)
  - *Epic Fantasy* (Ethereal glow, ancient runes, magic particles)
  - *Cinematic 3D* (Pixar / Disney / Blender 3D render)
  - *Oil Painting* (Impasto canvas brushwork, Rembrandt lighting)
  - *Minimal Vector* (Clean geometry, negative space)
  - *Vaporwave* (80s synthwave, nostalgic sunset grid)
- **📐 Dynamic Aspect Ratios**: Choose from `1:1 Square`, `16:9 Landscape`, `9:16 Portrait (Mobile/Reels)`, and `4:3 Classic`.
- **🖼️ Interactive Community Gallery**:
  - Filter by style or search by prompt keyword
  - Like / favorite artworks with live counter
  - One-click **"Remix This Prompt"** to copy prompt & style back into the generator
  - Fullscreen Lightbox with metadata, aspect ratio, and prompt inspector
- **📥 CORS-Proof Full-Res Downloads**: Integrated server-side download proxy ensures you can download images directly to your machine as `.png` files without browser cross-origin security blocks.
- **🛡️ Resilient Generative Fallback**: Includes an internal procedural vector art engine, guaranteeing that even during external network outages, the app never crashes or displays a broken image icon.

---

## 📁 Project Structure

```
imagify/
├── package.json              # Monorepo scripts
├── start-dev.bat             # 1-Click Windows batch launcher
├── start-dev.ps1             # 1-Click PowerShell launcher
├── README.md
│
├── server/                   # Node.js + Express.js API
│   ├── package.json
│   ├── .env
│   ├── .env.example
│   └── src/
│       ├── index.js          # Express app entry & middleware
│       ├── controllers/
│       │   ├── imageController.js
│       │   └── historyController.js
│       ├── routes/
│       │   ├── imageRoutes.js
│       │   └── historyRoutes.js
│       ├── services/
│       │   ├── aiService.js       # AI API dispatcher (Pollinations, DALL-E, HF)
│       │   └── promptEnhancer.js  # Cinematic prompt expansion logic
│       └── data/
│           └── history.json       # Gallery persistence file
│
└── client/                   # React.js + Vite + Tailwind CSS Frontend
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx           # Main application state & layout
        ├── index.css
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Hero.jsx
        │   ├── ImageGenerator.jsx
        │   ├── StyleSelector.jsx
        │   ├── AspectRatioSelector.jsx
        │   ├── ResultDisplay.jsx
        │   ├── Gallery.jsx
        │   ├── LightboxModal.jsx
        │   ├── SettingsModal.jsx
        │   ├── Features.jsx
        │   └── Footer.jsx
        ├── services/
        │   └── api.js        # Axios API client
        ├── utils/
        │   └── downloadHelper.js
        └── data/
            ├── styles.js
            ├── aspectRatios.js
            └── samplePrompts.js
```

---

## 🛠️ Quick Start Guide

### 1. Run with 1-Click Launcher (Windows)
Double-click `start-dev.bat` or run:
```powershell
.\start-dev.ps1
```
This automatically launches both the Express backend on port `5000` and the React frontend on port `5173`.

---

### 2. Manual Start

#### Start Backend:
```bash
cd server
npm install
npm run dev
```
Backend runs at: **`http://localhost:5000`** (Health check: `http://localhost:5000/api/health`)

#### Start Frontend:
```bash
cd client
npm install
npm run dev
```
Frontend runs at: **`http://localhost:5173`**

---

## 🔌 API Reference

### 1. `POST /api/images/generate`
Generates an image from a prompt.
```json
{
  "prompt": "A cybernetic tiger prowling through a neon jungle",
  "style": "cyberpunk",
  "aspectRatio": "16:9",
  "enhance": true,
  "negativePrompt": "blurry, low quality"
}
```

### 2. `POST /api/images/enhance`
Expands a plain text prompt into a rich cinematic prompt with lighting and style modifiers.
```json
{
  "prompt": "a cabin in the woods",
  "style": "photorealistic"
}
```

### 3. `GET /api/images/random-prompt`
Returns a random creative prompt with recommended style and aspect ratio.

### 4. `GET /api/images/download?url=...&filename=...`
Streams the image as an attachment to bypass CORS restrictions.

### 5. `GET /api/history`
Fetches saved creations. Supports query parameters `?style=...`, `?search=...`, and `?sort=likes|recent`.

### 6. `POST /api/history/like/:id`
Increments like count for a specific image.

### 7. `DELETE /api/history/:id`
Removes an image from the gallery.

---

## ⚙️ Optional API Key Configuration

The app **works 100% out of the box with zero API keys** using Pollinations.ai Flux.

If you wish to use OpenAI's DALL-E 3:
1. Open the **Settings** modal in the top-right corner of the web UI.
2. Select **OpenAI DALL-E 3** and paste your `sk-...` API Key.
3. Or set it in `server/.env`:
   ```env
   OPENAI_API_KEY=sk-your-openai-key-here
   ```

---

## 📜 License
MIT License. Built for creators, developers, and portfolios.
