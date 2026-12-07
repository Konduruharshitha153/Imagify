import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImageGenerator from './components/ImageGenerator';
import ResultDisplay from './components/ResultDisplay';
import Gallery from './components/Gallery';
import Features from './components/Features';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';
import SettingsModal from './components/SettingsModal';
import { api } from './services/api';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('photorealistic');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [currentImage, setCurrentImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [executionTimeMs, setExecutionTimeMs] = useState(0);
  const [history, setHistory] = useState([]);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Settings from localStorage
  const [appSettings, setAppSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('imagify_settings');
      return saved ? JSON.parse(saved) : { provider: 'pollinations', apiKey: '', hfToken: '' };
    } catch {
      return { provider: 'pollinations', apiKey: '', hfToken: '' };
    }
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Load initial gallery history
  const loadHistory = async () => {
    try {
      const res = await api.getHistory({ limit: 50 });
      if (res?.data) {
        setHistory(res.data);
      }
    } catch (err) {
      console.warn('Could not load history yet:', err.message);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // Save settings handler
  const handleSaveSettings = (newSettings) => {
    setAppSettings(newSettings);
    localStorage.setItem('imagify_settings', JSON.stringify(newSettings));
    showToast('Preferences updated successfully!', 'success');
  };

  // Generate Image Action
  const handleGenerate = async (params) => {
    setIsLoading(true);
    setExecutionTimeMs(0);

    try {
      const result = await api.generate(params);
      if (result?.success && result?.data) {
        setCurrentImage(result.data);
        setExecutionTimeMs(result.executionTimeMs || 0);

        // Add to history list state
        setHistory((prev) => [result.data, ...prev.filter(item => item.id !== result.data.id)]);

        // Trigger confetti celebration
        try {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 }
          });
        } catch {
          // ignore confetti errors
        }

        showToast('Image generated successfully!', 'success');
      } else {
        throw new Error(result?.error || 'Generation failed');
      }
    } catch (err) {
      console.error('Generation error:', err);
      showToast(err.response?.data?.error || err.message || 'Image generation failed', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Like an image
  const handleLike = async (id) => {
    try {
      const res = await api.likeImage(id);
      if (res?.success) {
        setHistory((prev) =>
          prev.map((item) => (item.id === id ? { ...item, likes: res.likes } : item))
        );
        if (currentImage && currentImage.id === id) {
          setCurrentImage((prev) => ({ ...prev, likes: res.likes }));
        }
        if (lightboxImage && lightboxImage.id === id) {
          setLightboxImage((prev) => ({ ...prev, likes: res.likes }));
        }
      }
    } catch (err) {
      console.error('Like failed:', err);
    }
  };

  // Delete an image
  const handleDelete = async (id) => {
    try {
      const res = await api.deleteImage(id);
      if (res?.success) {
        setHistory((prev) => prev.filter((item) => item.id !== id));
        if (currentImage && currentImage.id === id) {
          setCurrentImage(null);
        }
        showToast('Artwork removed from gallery', 'info');
      }
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  // Select Prompt from Sample or Gallery
  const handleSelectPrompt = (newPrompt, newStyle, newAspectRatio) => {
    setPrompt(newPrompt);
    if (newStyle) setSelectedStyle(newStyle);
    if (newAspectRatio) setAspectRatio(newAspectRatio);
    showToast('Prompt loaded into generator!', 'info');
  };

  return (
    <div className="min-h-screen bg-[#0a0b10] text-slate-100 flex flex-col font-sans selection:bg-purple-600/30 selection:text-purple-300">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold shadow-2xl backdrop-blur-md flex items-center gap-2 border ${
              toast.type === 'error'
                ? 'bg-rose-950/90 text-rose-200 border-rose-500/40'
                : toast.type === 'info'
                ? 'bg-indigo-950/90 text-indigo-200 border-indigo-500/40'
                : 'bg-purple-950/90 text-purple-200 border-purple-500/40'
            }`}
          >
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <Navbar
        onOpenSettings={() => setIsSettingsOpen(true)}
        onNavigateToGallery={() => {
          document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Hero Section */}
        <Hero onSelectPrompt={handleSelectPrompt} />

        {/* 2-Column Main Generator & Preview Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-4">
          {/* Left Column: Generator Form (7 cols) */}
          <div className="lg:col-span-7">
            <ImageGenerator
              prompt={prompt}
              setPrompt={setPrompt}
              selectedStyle={selectedStyle}
              setSelectedStyle={setSelectedStyle}
              aspectRatio={aspectRatio}
              setAspectRatio={setAspectRatio}
              onGenerate={handleGenerate}
              isLoading={isLoading}
              appSettings={appSettings}
            />
          </div>

          {/* Right Column: Result / Preview Stage (5 cols) */}
          <div className="lg:col-span-5 sticky top-24">
            <ResultDisplay
              currentImage={currentImage}
              isLoading={isLoading}
              executionTimeMs={executionTimeMs}
              onOpenLightbox={(img) => setLightboxImage(img)}
              onLike={handleLike}
              onUsePrompt={handleSelectPrompt}
            />
          </div>
        </div>

        {/* Gallery Section */}
        <Gallery
          history={history}
          onLike={handleLike}
          onDelete={handleDelete}
          onSelectPrompt={handleSelectPrompt}
          onOpenLightbox={(img) => setLightboxImage(img)}
        />

        {/* Features Grid */}
        <Features />
      </main>

      {/* Footer */}
      <Footer />

      {/* Lightbox Modal */}
      {lightboxImage && (
        <LightboxModal
          image={lightboxImage}
          onClose={() => setLightboxImage(null)}
          onLike={handleLike}
          onUsePrompt={handleSelectPrompt}
        />
      )}

      {/* Settings Modal */}
      {isSettingsOpen && (
        <SettingsModal
          settings={appSettings}
          onSaveSettings={handleSaveSettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </div>
  );
}
