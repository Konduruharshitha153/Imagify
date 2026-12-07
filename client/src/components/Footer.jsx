import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/5 py-10 bg-[#07080d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <span className="text-sm font-bold text-white tracking-wide">
              Imagify AI Studio
            </span>
            <p className="text-[11px] text-slate-400">
              Full-Stack Text-to-Image AI Web Application
            </p>
          </div>
        </div>

        {/* Tech Stack badges */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {['React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'Flux / DALL-E 3 API'].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-white/5 text-slate-300 border border-white/5"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="text-[11px] text-slate-500 flex items-center gap-1">
          Built with <Heart className="w-3 h-3 text-rose-500 fill-rose-500/30 inline" /> for AI artists and creators.
        </div>
      </div>
    </footer>
  );
}
