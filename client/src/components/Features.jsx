import React from 'react';
import { Zap, Palette, Wand2, ShieldCheck, DownloadCloud, Sparkles } from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    title: 'Lightning Fast Generation',
    desc: 'Powered by state-of-the-art Flux and SDXL diffusion pipelines. Experience real-time AI rendering with zero unnecessary queues.',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10'
  },
  {
    icon: Wand2,
    title: 'AI Prompt Enhancement',
    desc: 'One-click prompt expander injects professional cinematic lighting, 8k textures, and composition modifiers to level up any basic concept.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10'
  },
  {
    icon: Palette,
    title: '8+ Curated Artistic Styles',
    desc: 'Switch effortlessly across Photorealism, Cyberpunk, Studio Ghibli Anime, Epic Fantasy, 3D Pixar, Oil Painting, and Vaporwave.',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10'
  },
  {
    icon: DownloadCloud,
    title: 'Full-Res Export & CORS Proxy',
    desc: 'Download crystal-clear high-definition images directly to your machine with safe proxying without annoying browser CORS blocks.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10'
  },
  {
    icon: Sparkles,
    title: 'Dynamic Aspect Ratios',
    desc: 'Generate perfect 1:1 avatars, 16:9 widescreen wallpapers, 9:16 mobile reels, and classic 4:3 fine-art frames with optimal resolution.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10'
  },
  {
    icon: ShieldCheck,
    title: 'Robust Full-Stack Pipeline',
    desc: 'Built with React 18, Tailwind CSS, Node.js & Express. Includes resilient fallback mechanisms so your generator never stops working.',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10'
  }
];

export default function Features() {
  return (
    <section id="features" className="mt-20 py-12 border-t border-white/5">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs uppercase font-bold tracking-wider text-purple-400 mb-2 block">
          Key Capabilities
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
          Engineered for Unlimited Creativity
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2">
          Everything you need to conceptualize, generate, and export museum-grade AI images in a modern full-stack web application.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURES.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col justify-between"
            >
              <div>
                <div className={`w-10 h-10 rounded-xl ${feat.bg} flex items-center justify-center mb-4 border border-white/10`}>
                  <Icon className={`w-5 h-5 ${feat.color}`} />
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
