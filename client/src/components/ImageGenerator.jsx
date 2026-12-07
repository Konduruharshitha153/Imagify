import React, { useState } from 'react';
import { 
  Sparkles, 
  Wand2, 
  Shuffle, 
  Trash2, 
  ChevronDown, 
  ChevronUp, 
  Cpu, 
  ShieldAlert, 
  SlidersHorizontal 
} from 'lucide-react';
import StyleSelector from './StyleSelector';
import AspectRatioSelector from './AspectRatioSelector';
import { api } from '../services/api';

export default function ImageGenerator({
  prompt,
  setPrompt,
  selectedStyle,
  setSelectedStyle,
  aspectRatio,
  setAspectRatio,
  onGenerate,
  isLoading,
  appSettings
}) {
  const [negativePrompt, setNegativePrompt] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [autoEnhance, setAutoEnhance] = useState(true);

  // Handle Surprise Me
  const handleSurpriseMe = async () => {
    try {
      const res = await api.getRandomPrompt();
      if (res?.data) {
        setPrompt(res.data.prompt);
        if (res.data.style) setSelectedStyle(res.data.style);
        if (res.data.aspectRatio) setAspectRatio(res.data.aspectRatio);
      }
    } catch (err) {
      console.error('Failed to get random prompt:', err);
    }
  };

  // Handle AI Enhance
  const handleEnhance = async () => {
    if (!prompt.trim() || isEnhancing) return;
    setIsEnhancing(true);
    try {
      const res = await api.enhancePrompt(prompt, selectedStyle);
      if (res?.enhancedPrompt) {
        setPrompt(res.enhancedPrompt);
      }
    } catch (err) {
      console.error('Enhance failed:', err);
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    onGenerate({
      prompt: prompt.trim(),
      style: selectedStyle,
      aspectRatio,
      negativePrompt: negativePrompt.trim(),
      enhance: autoEnhance,
      provider: appSettings.provider,
      apiKey: appSettings.apiKey,
      hfToken: appSettings.hfToken
    });
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div id="create" className="glass-panel rounded-2xl p-5 sm:p-7 shadow-2xl relative overflow-hidden">
      {/* Decorative top border accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Prompt Input Box */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Prompt Description
            </label>
            <div className="flex items-center gap-2">
              {prompt && (
                <button
                  type="button"
                  onClick={() => setPrompt('')}
                  className="text-[11px] text-slate-400 hover:text-rose-400 flex items-center gap-1 transition"
                  title="Clear text"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={handleSurpriseMe}
                className="text-[11px] px-2.5 py-1 rounded-md bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/20 flex items-center gap-1.5 transition"
                title="Generate an imaginative idea"
              >
                <Shuffle className="w-3 h-3 text-purple-400" />
                Surprise Me
              </button>
            </div>
          </div>

          <div className="relative">
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="E.g., A celestial fox running through a galaxy of diamond dust, volumetric starlight, 8k..."
              className="w-full bg-[#0d0f17] border border-white/10 rounded-xl p-3.5 text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none transition shadow-inner font-normal"
            />

            {/* Prompt Actions Bar inside textarea footer */}
            <div className="flex items-center justify-between mt-1 px-1">
              <span className="text-[11px] text-slate-400 font-mono">
                {prompt.length} characters • <span className="text-purple-400/80">Ctrl + Enter to generate</span>
              </span>

              <button
                type="button"
                onClick={handleEnhance}
                disabled={!prompt.trim() || isEnhancing}
                className={`text-xs px-2.5 py-1 rounded-lg font-medium flex items-center gap-1.5 transition ${
                  prompt.trim() && !isEnhancing
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-sm shadow-purple-500/30'
                    : 'bg-white/5 text-slate-500 cursor-not-allowed'
                }`}
                title="Expand prompt with cinematic lighting & detail modifiers"
              >
                <Wand2 className={`w-3.5 h-3.5 ${isEnhancing ? 'animate-spin' : ''}`} />
                {isEnhancing ? 'Enhancing...' : 'Magic Enhance'}
              </button>
            </div>
          </div>
        </div>

        {/* Style Selector */}
        <StyleSelector selectedStyle={selectedStyle} onSelectStyle={setSelectedStyle} />

        {/* Aspect Ratio Selector */}
        <AspectRatioSelector selectedRatio={aspectRatio} onSelectRatio={setAspectRatio} />

        {/* Advanced Accordion Toggle */}
        <div className="pt-2 border-t border-white/5">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center justify-between w-full text-xs text-slate-400 hover:text-white transition py-1"
          >
            <span className="flex items-center gap-1.5 font-medium">
              <SlidersHorizontal className="w-3.5 h-3.5 text-purple-400" />
              Advanced Parameters & Negative Prompt
            </span>
            {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showAdvanced && (
            <div className="mt-4 space-y-4 p-4 rounded-xl bg-[#0d0f17]/60 border border-white/5">
              {/* Negative Prompt */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Negative Prompt (Things to exclude)
                </label>
                <input
                  type="text"
                  value={negativePrompt}
                  onChange={(e) => setNegativePrompt(e.target.value)}
                  placeholder="blurry, distorted face, extra limbs, watermark, low quality, oversaturated"
                  className="w-full bg-[#12141e] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
              </div>

              {/* Enhance Checkbox */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-200">Auto-Apply Style Modifiers</p>
                  <p className="text-[11px] text-slate-400">
                    Automatically enriches prompts with camera lenses, lighting, and 8k rendering keywords.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={autoEnhance}
                  onChange={(e) => setAutoEnhance(e.target.checked)}
                  className="w-4 h-4 accent-purple-600 rounded bg-[#12141e] border-white/10 cursor-pointer"
                />
              </div>

              {/* Active Provider Indicator */}
              <div className="flex items-center justify-between text-xs pt-2 border-t border-white/5">
                <span className="text-slate-400">Current AI Engine:</span>
                <span className="font-mono text-purple-300 uppercase font-semibold">
                  {appSettings.provider} (Model: Flux/SDXL)
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Primary Submit Button */}
        <div>
          <button
            type="submit"
            disabled={!prompt.trim() || isLoading}
            className={`w-full py-4 px-6 rounded-xl font-bold text-base tracking-wide flex items-center justify-center gap-3 transition-all duration-300 shadow-xl ${
              !prompt.trim() || isLoading
                ? 'bg-purple-900/40 text-purple-300/40 cursor-not-allowed border border-purple-800/30'
                : 'bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 hover:from-purple-500 hover:via-indigo-500 hover:to-pink-500 text-white shadow-purple-600/30 hover:shadow-purple-600/50 hover:scale-[1.01] active:scale-[0.99] border border-purple-400/30'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Synthesizing Artwork with AI...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-purple-200 animate-pulse" />
                <span>Generate Artwork</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
