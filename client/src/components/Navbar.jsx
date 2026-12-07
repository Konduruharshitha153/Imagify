import React, { useState, useEffect } from 'react';
import { Sparkles, Sliders, Server, Zap, Github, RefreshCw } from 'lucide-react';
import { api } from '../services/api';

export default function Navbar({ onOpenSettings, onNavigateToGallery }) {
  const [serverStatus, setServerStatus] = useState('checking'); // 'online' | 'offline' | 'checking'

  const checkStatus = async () => {
    try {
      const data = await api.checkHealth();
      if (data?.status === 'online') {
        setServerStatus('online');
      } else {
        setServerStatus('offline');
      }
    } catch {
      setServerStatus('offline');
    }
  };

  useEffect(() => {
    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0a0b10]/80 border-b border-white/5 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-500 p-0.5 shadow-lg shadow-purple-500/25 flex items-center justify-center">
            <div className="w-full h-full bg-[#0d0f1a] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-purple-100 to-purple-400 bg-clip-text text-transparent">
                Imagify
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                AI Studio
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block -mt-0.5">
              Text-to-Image Generation Engine
            </p>
          </div>
        </div>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/5">
          <a
            href="#create"
            className="px-4 py-1.5 rounded-full text-xs font-medium text-white bg-purple-600/30 border border-purple-500/30 hover:bg-purple-600/40 transition"
          >
            Create Art
          </a>
          <button
            onClick={onNavigateToGallery}
            className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition"
          >
            Explore Gallery
          </button>
          <a
            href="#features"
            className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition"
          >
            Features
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Server Ping Indicator */}
          <div
            onClick={checkStatus}
            title={`Backend Status: ${serverStatus} (Click to refresh)`}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10 transition"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                serverStatus === 'online'
                  ? 'bg-emerald-400 shadow-sm shadow-emerald-400 animate-pulse'
                  : serverStatus === 'offline'
                  ? 'bg-rose-500'
                  : 'bg-amber-400'
              }`}
            />
            <span className="text-[11px] text-slate-300 capitalize hidden sm:inline">
              API {serverStatus}
            </span>
          </div>

          {/* Settings Trigger */}
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 transition flex items-center gap-1.5 text-xs"
            title="Configure API Keys & Providers"
          >
            <Sliders className="w-4 h-4 text-purple-400" />
            <span className="hidden sm:inline">Settings</span>
          </button>
        </div>
      </div>
    </header>
  );
}
