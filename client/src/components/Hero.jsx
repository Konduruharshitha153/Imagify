import React from 'react';
import { Sparkles, ArrowRight, Wand2, Compass } from 'lucide-react';
import { SAMPLE_PROMPTS } from '../data/samplePrompts';

export default function Hero({ onSelectPrompt }) {
  return (
    <section className="relative pt-10 pb-8 text-center overflow-hidden">
      {/* Background ambient radial gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-purple-600/15 via-indigo-600/15 to-pink-500/10 blur-[100px] -z-10 pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Release / Capability Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium mb-6 shadow-sm">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
          </span>
          Next-Gen AI Image Synthesis • Powered by Flux & DALL-E
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-5 leading-[1.15]">
          Turn Any Imagination Into{' '}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-300 bg-clip-text text-transparent">
            Photorealistic AI Art
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
          Type your wildest creative ideas and generate high-resolution, cinema-quality visuals in seconds. Zero complex setups, fully responsive, and ready to download.
        </p>

        {/* Quick Inspiration Prompts Carousel / Chips */}
        <div className="mt-6 text-left">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-purple-400" />
              Try an inspiration prompt:
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
            {SAMPLE_PROMPTS.slice(0, 4).map((sample, idx) => (
              <button
                key={idx}
                onClick={() => onSelectPrompt(sample.prompt, sample.style, sample.aspectRatio)}
                className="flex-shrink-0 text-left text-xs bg-white/5 hover:bg-purple-600/20 hover:border-purple-500/40 border border-white/5 text-slate-300 hover:text-white px-3.5 py-2 rounded-xl transition duration-200 max-w-xs truncate group"
              >
                <span className="text-purple-400 font-mono text-[11px] mr-1.5 group-hover:text-purple-300">
                  ⚡
                </span>
                {sample.prompt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
