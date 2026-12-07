import React, { useState } from 'react';
import { 
  Heart, 
  Download, 
  Maximize2, 
  Search, 
  Sparkles, 
  Trash2, 
  Filter,
  ArrowUpRight
} from 'lucide-react';
import { downloadImage } from '../utils/downloadHelper';

export default function Gallery({
  history,
  onLike,
  onDelete,
  onSelectPrompt,
  onOpenLightbox
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStyleFilter, setSelectedStyleFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent'); // 'recent' | 'likes'

  // Filter and sort items
  const filteredList = history.filter((item) => {
    const matchesSearch = 
      item.prompt?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.finalPrompt?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStyle = 
      selectedStyleFilter === 'all' || 
      item.style?.toLowerCase() === selectedStyleFilter.toLowerCase();
    return matchesSearch && matchesStyle;
  }).sort((a, b) => {
    if (sortBy === 'likes') {
      return (b.likes || 0) - (a.likes || 0);
    }
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const handleDownloadItem = async (e, item) => {
    e.stopPropagation();
    const cleanName = `imagify-${(item.prompt || 'art').slice(0, 20).replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
    await downloadImage(item.imageUrl, cleanName);
  };

  return (
    <section id="gallery" className="mt-16 pt-8 border-t border-white/5">
      {/* Title & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-2 border border-purple-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Community & Recent Creations
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Explore AI Masterpieces
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Browse through community generations, click any prompt to remix, or download your favorites.
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search prompts..."
              className="bg-[#12141e] border border-white/10 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 w-44 sm:w-56"
            />
          </div>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#12141e] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
          >
            <option value="recent">Latest First</option>
            <option value="likes">Most Popular</option>
          </select>
        </div>
      </div>

      {/* Style Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-none no-scrollbar mb-6">
        {[
          { id: 'all', label: 'All Styles' },
          { id: 'photorealistic', label: 'Photorealistic' },
          { id: 'cyberpunk', label: 'Cyberpunk' },
          { id: 'anime', label: 'Anime' },
          { id: 'fantasy', label: 'Fantasy' },
          { id: 'cinematic_3d', label: 'Cinematic 3D' },
          { id: 'vaporwave', label: 'Vaporwave' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedStyleFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${
              selectedStyleFilter === tab.id
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 border border-white/5'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {filteredList.length === 0 ? (
        <div className="text-center py-16 bg-[#12141e]/50 rounded-2xl border border-white/5">
          <p className="text-sm font-medium text-slate-300">No creations match your search.</p>
          <p className="text-xs text-slate-500 mt-1">Try a different keyword or reset filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredList.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(item)}
              className="glass-card rounded-2xl overflow-hidden group relative flex flex-col justify-between cursor-pointer border border-white/5 hover:border-purple-500/40 transition-all duration-300"
            >
              {/* Image Preview with Aspect Container */}
              <div className="relative aspect-square w-full overflow-hidden bg-black/40">
                <img
                  src={item.imageUrl}
                  alt={item.prompt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Top style badge */}
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-black/60 text-purple-300 backdrop-blur-md border border-white/10">
                    {item.style?.replace('_', ' ')}
                  </span>
                </div>

                {/* Hover overlay actions */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-3.5 flex flex-col justify-between">
                  <div className="flex justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => handleDownloadItem(e, item)}
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition"
                      title="Download Image"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(item.id);
                      }}
                      className="p-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/40 text-rose-300 backdrop-blur-md transition"
                      title="Delete from list"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* "Use This Prompt" Quick Action */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPrompt(item.prompt, item.style, item.aspectRatio);
                      // Scroll up to create box
                      document.getElementById('create')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition shadow-md shadow-purple-600/30"
                  >
                    <span>Remix This Prompt</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Card Footer Info */}
              <div className="p-3.5 flex flex-col justify-between gap-2 bg-[#12141e]/90">
                <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed font-normal">
                  "{item.prompt}"
                </p>

                <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/5">
                  <span className="font-mono text-slate-400">
                    {item.dimensions?.width}×{item.dimensions?.height}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onLike(item.id);
                    }}
                    className="flex items-center gap-1 text-slate-400 hover:text-rose-400 transition"
                  >
                    <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400/20" />
                    <span className="font-medium text-slate-300">{item.likes || 0}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
