import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Maximize2, 
  Copy, 
  Check, 
  Heart, 
  Sparkles, 
  Clock, 
  Layers, 
  ExternalLink,
  Share2
} from 'lucide-react';
import { downloadImage } from '../utils/downloadHelper';

const LOADING_TIPS = [
  "Crafting volumetric lighting & atmosphere...",
  "Running neural diffusion sampling passes...",
  "Synthesizing high-frequency micro textures...",
  "Applying photorealistic tone curves...",
  "Polishing final pixel resolution..."
];

export default function ResultDisplay({
  currentImage,
  isLoading,
  executionTimeMs,
  onOpenLightbox,
  onLike,
  onUsePrompt
}) {
  const [tipIndex, setTipIndex] = useState(0);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Rotate tips during loading
  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % LOADING_TIPS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleCopyPrompt = async () => {
    if (!currentImage?.prompt) return;
    try {
      await navigator.clipboard.writeText(currentImage.prompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch (err) {
      console.error('Failed to copy prompt:', err);
    }
  };

  const handleDownload = async () => {
    if (!currentImage?.imageUrl) return;
    setIsDownloading(true);
    const cleanName = `imagify-${(currentImage.prompt || 'art').slice(0, 20).replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
    await downloadImage(currentImage.imageUrl, cleanName);
    setIsDownloading(false);
  };

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-7 shadow-2xl flex flex-col justify-between h-full min-h-[460px] relative overflow-hidden">
      {/* Decorative ambient background */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse" />
          <h2 className="text-sm font-bold tracking-wider uppercase text-slate-200">
            {isLoading ? 'Synthesizing...' : currentImage ? 'Generated Canvas' : 'Preview Canvas'}
          </h2>
        </div>

        {currentImage && !isLoading && (
          <div className="flex items-center gap-2">
            {executionTimeMs > 0 && (
              <span className="text-[11px] font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/5">
                <Clock className="w-3 h-3 text-purple-400" />
                {(executionTimeMs / 1000).toFixed(1)}s
              </span>
            )}
            <span className="text-[11px] font-mono uppercase text-purple-300 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
              {currentImage.model || 'Flux'}
            </span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 flex flex-col justify-center items-center relative">
        {/* Loading State */}
        {isLoading && (
          <div className="w-full h-full min-h-[360px] flex flex-col items-center justify-center p-6 text-center">
            {/* Shimmer skeleton image box */}
            <div className="w-full max-w-sm aspect-square rounded-2xl shimmer border border-white/10 relative overflow-hidden mb-6 flex flex-col items-center justify-center">
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-purple-600/30 border border-purple-400/40 flex items-center justify-center mb-3 shadow-lg shadow-purple-600/30">
                  <Sparkles className="w-7 h-7 text-purple-300 animate-spin" />
                </div>
                <span className="text-xs font-mono text-purple-300 tracking-wider uppercase">
                  Rendering AI Pixels
                </span>
              </div>
            </div>

            {/* Live Tip */}
            <p className="text-sm font-medium text-slate-200 animate-fade-in transition-all duration-300 mb-2">
              {LOADING_TIPS[tipIndex]}
            </p>
            <p className="text-xs text-slate-400 max-w-xs">
              Generating full-resolution artwork with deep neural conditioning.
            </p>
          </div>
        )}

        {/* Generated Image State */}
        {!isLoading && currentImage && (
          <div className="w-full flex flex-col items-center">
            {/* Image Container */}
            <div className="relative group w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black/40">
              <img
                src={currentImage.imageUrl}
                alt={currentImage.prompt}
                className="w-full h-auto object-cover max-h-[440px] rounded-2xl transition duration-500 group-hover:scale-[1.02]"
                loading="eager"
              />

              {/* Hover overlay quick buttons */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-200 p-4 flex flex-col justify-between">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onOpenLightbox(currentImage)}
                    className="p-2.5 rounded-xl bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition border border-white/10"
                    title="Fullscreen Lightbox"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-left">
                  <p className="text-xs text-slate-300 line-clamp-2 mb-1">
                    "{currentImage.prompt}"
                  </p>
                  <p className="text-[10px] text-purple-400 font-mono">
                    {currentImage.dimensions?.width} × {currentImage.dimensions?.height} px
                  </p>
                </div>
              </div>
            </div>

            {/* Prompt details bar */}
            <div className="w-full mt-4 p-3.5 rounded-xl bg-[#0d0f17]/80 border border-white/5 text-left">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                    Prompt
                  </span>
                  <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed">
                    {currentImage.prompt}
                  </p>
                </div>
                <button
                  onClick={handleCopyPrompt}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition flex-shrink-0"
                  title="Copy Prompt"
                >
                  {copiedPrompt ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-white/5">
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20 capitalize font-medium">
                  Style: {currentImage.style?.replace('_', ' ')}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/5 font-mono">
                  Ratio: {currentImage.aspectRatio}
                </span>
                {currentImage.seed && (
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-slate-400 border border-white/5 font-mono">
                    Seed: #{currentImage.seed}
                  </span>
                )}
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-4">
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="py-2.5 px-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition shadow-lg shadow-purple-600/25 border border-purple-400/20"
              >
                <Download className="w-3.5 h-3.5" />
                {isDownloading ? 'Downloading...' : 'Download HD'}
              </button>

              <button
                onClick={() => onLike(currentImage.id)}
                className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white font-medium text-xs flex items-center justify-center gap-1.5 transition border border-white/10"
              >
                <Heart className="w-3.5 h-3.5 text-rose-400" />
                <span>Like ({currentImage.likes || 0})</span>
              </button>

              <button
                onClick={() => onOpenLightbox(currentImage)}
                className="col-span-2 sm:col-span-1 py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white font-medium text-xs flex items-center justify-center gap-1.5 transition border border-white/10"
              >
                <Maximize2 className="w-3.5 h-3.5 text-purple-300" />
                <span>Lightbox</span>
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !currentImage && (
          <div className="text-center p-8 flex flex-col items-center justify-center">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-purple-900/30 to-indigo-900/20 border border-purple-500/20 flex items-center justify-center mb-4 shadow-xl shadow-purple-500/10">
              <Sparkles className="w-10 h-10 text-purple-400" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Ready to Create</h3>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed mb-6">
              Enter any prompt on the left, pick an artistic aesthetic, and click <strong>Generate Artwork</strong> to bring your vision to life.
            </p>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-left max-w-sm w-full">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 block mb-1">
                Pro Tip:
              </span>
              <p className="text-xs text-slate-300">
                Click <strong>Magic Enhance</strong> to automatically enrich your prompt with professional lighting, camera angles, and rendering keywords!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
