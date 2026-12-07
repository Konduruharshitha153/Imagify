import React from 'react';
import { STYLES } from '../data/styles';
import { Palette, Check } from 'lucide-react';

export default function StyleSelector({ selectedStyle, onSelectStyle }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
          <Palette className="w-4 h-4 text-purple-400" />
          Choose Art Style
        </label>
        <span className="text-xs text-slate-400">
          Selected: <strong className="text-purple-300 capitalize">{selectedStyle.replace('_', ' ')}</strong>
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {STYLES.map((style) => {
          const isSelected = selectedStyle === style.id;
          return (
            <button
              key={style.id}
              type="button"
              onClick={() => onSelectStyle(style.id)}
              className={`relative text-left p-3 rounded-xl border transition-all duration-200 flex flex-col justify-between group ${
                isSelected
                  ? 'bg-gradient-to-br from-purple-900/50 to-indigo-950/60 border-purple-500 shadow-md shadow-purple-500/20 ring-1 ring-purple-500'
                  : 'bg-[#151824]/60 hover:bg-[#1c2030] border-white/5 hover:border-white/20'
              }`}
            >
              {/* Badge if present */}
              {style.badge && (
                <span className="absolute top-2 right-2 text-[9px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {style.badge}
                </span>
              )}

              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xl">{style.icon}</span>
                <span className="text-xs font-bold text-white group-hover:text-purple-300 transition-colors">
                  {style.name}
                </span>
              </div>

              <p className="text-[11px] text-slate-400 line-clamp-1 group-hover:text-slate-300">
                {style.desc}
              </p>

              {isSelected && (
                <div className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-purple-500 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-white" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
