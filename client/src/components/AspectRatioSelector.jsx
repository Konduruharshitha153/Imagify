import React from 'react';
import { ASPECT_RATIOS } from '../data/aspectRatios';
import { Ratio } from 'lucide-react';

export default function AspectRatioSelector({ selectedRatio, onSelectRatio }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
          <Ratio className="w-4 h-4 text-purple-400" />
          Aspect Ratio & Dimensions
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {ASPECT_RATIOS.map((item) => {
          const isSelected = selectedRatio === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectRatio(item.id)}
              className={`text-left p-3 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'bg-purple-900/40 border-purple-500 shadow-sm shadow-purple-500/20 ring-1 ring-purple-500'
                  : 'bg-[#151824]/60 hover:bg-[#1c2030] border-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                {/* Visual Ratio Box */}
                <div
                  className={`border-2 rounded-sm flex items-center justify-center transition-colors ${
                    isSelected ? 'border-purple-400 bg-purple-500/20' : 'border-slate-500 bg-white/5'
                  } ${item.iconWidth}`}
                />
                <span className="text-xs font-bold text-white">{item.ratio}</span>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-200">{item.name}</p>
                <p className="text-[10px] text-slate-400">{item.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
