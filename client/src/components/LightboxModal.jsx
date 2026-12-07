import React, { useEffect } from 'react';
import { X, Download, Copy, Check, Heart, ExternalLink, Sparkles } from 'lucide-react';
import { downloadImage } from '../utils/downloadHelper';

export default function LightboxModal({ image, onClose, onLike, onUsePrompt }) {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!image) return null;

  const handleCopy = async () => {
    if (!image.prompt) return;
    try {
      await navigator.clipboard.writeText(image.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownload = async () => {
    const cleanName = `imagify-${(image.prompt || 'art').slice(0, 25).replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
    await downloadImage(image.imageUrl, cleanName);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative max-w-4xl w-full bg-[#12141e] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/10 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Image Container */}
        <div className="flex-1 bg-black/60 flex items-center justify-center p-4 overflow-hidden">
          <img
            src={image.imageUrl}
            alt={image.prompt}
            className="max-h-[60vh] md:max-h-[80vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
          />
        </div>

        {/* Right: Details & Actions */}
        <div className="w-full md:w-80 p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 bg-[#0d0f17]">
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 block mb-1">
                Prompt
              </span>
              <p className="text-sm text-slate-100 leading-relaxed font-normal">
                "{image.prompt}"
              </p>
            </div>

            {/* Final Prompt / Enriched Prompt */}
            {image.finalPrompt && image.finalPrompt !== image.prompt && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Enriched Parameters
                </span>
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-mono">
                  {image.finalPrompt}
                </p>
              </div>
            )}

            {/* Metadata Pills */}
            <div className="space-y-2 pt-2 border-t border-white/5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Style</span>
                <span className="text-white capitalize font-medium">{image.style?.replace('_', ' ')}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Dimensions</span>
                <span className="text-white font-mono">{image.dimensions?.width} × {image.dimensions?.height}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>AI Engine</span>
                <span className="text-purple-300 font-mono uppercase">{image.model || image.provider || 'Flux'}</span>
              </div>
              {image.seed && (
                <div className="flex justify-between text-slate-400">
                  <span>Seed</span>
                  <span className="text-slate-300 font-mono">#{image.seed}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-6 mt-4 border-t border-white/5">
            <button
              onClick={handleDownload}
              className="w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-purple-600/25"
            >
              <Download className="w-4 h-4" />
              Download Image
            </button>

            <button
              onClick={handleCopy}
              className="w-full py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs flex items-center justify-center gap-2 transition border border-white/10"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied Prompt!' : 'Copy Prompt'}
            </button>

            <button
              onClick={() => {
                onUsePrompt(image.prompt, image.style, image.aspectRatio);
                onClose();
                document.getElementById('create')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-purple-300 text-xs flex items-center justify-center gap-2 transition border border-white/10"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              Use This Prompt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
