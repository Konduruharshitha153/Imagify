import React, { useState } from 'react';
import { X, Key, Cpu, ShieldCheck, Check } from 'lucide-react';

export default function SettingsModal({ settings, onSaveSettings, onClose }) {
  const [provider, setProvider] = useState(settings.provider || 'pollinations');
  const [apiKey, setApiKey] = useState(settings.apiKey || '');
  const [hfToken, setHfToken] = useState(settings.hfToken || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    onSaveSettings({
      provider,
      apiKey: apiKey.trim(),
      hfToken: hfToken.trim()
    });
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-w-md w-full bg-[#12141e] border border-white/10 rounded-2xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-lg bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
            <Cpu className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">AI Engine Settings</h3>
            <p className="text-xs text-slate-400">Configure generation providers and optional keys</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          {/* Provider Selector */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Primary AI Provider
            </label>
            <div className="space-y-2">
              <label
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition ${
                  provider === 'pollinations'
                    ? 'bg-purple-900/30 border-purple-500'
                    : 'bg-white/5 border-white/5 hover:bg-white/10'
                }`}
              >
                <input
                  type="radio"
                  name="provider"
                  value="pollinations"
                  checked={provider === 'pollinations'}
                  onChange={() => setProvider('pollinations')}
                  className="mt-0.5 accent-purple-600"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">Pollinations.ai (Flux & SDXL)</span>
                    <span className="text-[9px] uppercase font-bold px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Free & Ready
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    High quality, instant, photorealistic. No API key required.
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition ${
                  provider === 'openai'
                    ? 'bg-purple-900/30 border-purple-500'
                    : 'bg-white/5 border-white/5 hover:bg-white/10'
                }`}
              >
                <input
                  type="radio"
                  name="provider"
                  value="openai"
                  checked={provider === 'openai'}
                  onChange={() => setProvider('openai')}
                  className="mt-0.5 accent-purple-600"
                />
                <div>
                  <span className="text-xs font-bold text-white">OpenAI DALL-E 3</span>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Requires your custom OpenAI API Key (starts with sk-...)
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Conditional OpenAI Key input */}
          {provider === 'openai' && (
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                OpenAI API Key
              </label>
              <div className="relative">
                <Key className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk-proj-..."
                  className="w-full bg-[#0d0f17] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 font-mono"
                />
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-purple-600/30"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>Settings Saved!</span>
                </>
              ) : (
                <span>Save Preferences</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
