'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap, ArrowRight, Key } from 'lucide-react';
import Header from '@/components/Header';
import LoadingState from '@/components/LoadingState';
import StoryboardViewer from '@/components/StoryboardViewer';
import { StoryboardResponse } from '@/lib/types';

export default function Home() {
  const [story, setStory] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [storyboard, setStoryboard] = useState<StoryboardResponse | null>(null);

  const handleGenerate = async () => {
    if (!story.trim()) {
      setError('Please enter your advertisement story.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          story: story.trim(),
          ...(apiKey.trim() ? { apiKey: apiKey.trim() } : {}),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Generation failed. Please try again.');
        return;
      }

      setStoryboard(data);
    } catch (err) {
      setError('Network error. Please check your connection and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStoryboard(null);
    setStory('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white antialiased">
      {/* Background gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-500/[0.04] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-fuchsia-500/[0.03] rounded-full blur-[100px]" />
      </div>

      <Header />

      <main className="relative pt-24 pb-16">
        <AnimatePresence mode="wait">
          {storyboard ? (
            <motion.div
              key="viewer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <StoryboardViewer storyboard={storyboard} onReset={handleReset} />
            </motion.div>
          ) : (
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto px-6"
            >
              {/* Hero */}
              <div className="text-center mb-12">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/15 mb-6">
                    <Zap className="w-3.5 h-3.5 text-violet-400" />
                    <span className="text-xs font-medium text-violet-300/80">
                      AI-Powered Creative Direction
                    </span>
                  </div>
                </motion.div>

                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-4xl md:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-b from-white via-white/90 to-white/50 bg-clip-text text-transparent"
                >
                  Cinematic Storyboard
                  <br />
                  <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                    Agent
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-base text-white/35 max-w-md mx-auto leading-relaxed"
                >
                  Transform your advertisement story into a 22-frame cinematic
                  storyboard with detailed image & video generation prompts.
                </motion.p>
              </div>

              {/* Input section */}
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="space-y-4"
              >
                {/* Story input */}
                <div className="relative group">
                  <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-violet-500/20 via-transparent to-fuchsia-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <textarea
                    value={story}
                    onChange={(e) => {
                      setStory(e.target.value);
                      setError('');
                    }}
                    placeholder="Describe your advertisement story here...&#10;&#10;Example: A teenage girl discovers a new skincare product on her bedside table. She opens it curiously, applies it, and her confidence transforms as she gets ready for the day..."
                    className="relative w-full h-48 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-sm text-white/90 placeholder:text-white/20 focus:outline-none focus:border-violet-500/30 transition-colors resize-none leading-relaxed"
                  />
                </div>

                {/* API Key toggle */}
                <div>
                  <button
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="flex items-center gap-2 text-xs text-white/25 hover:text-white/50 transition-colors font-medium"
                  >
                    <Key className="w-3 h-3" />
                    {showApiKey ? 'Hide' : 'Custom'} API Key (optional)
                  </button>

                  {showApiKey && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="mt-2"
                    >
                      <input
                        type="password"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        placeholder="gsk_..."
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-white/80 placeholder:text-white/15 focus:outline-none focus:border-violet-500/30 transition-colors font-mono"
                      />
                    </motion.div>
                  )}
                </div>

                {/* Error display */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-xl bg-red-500/10 border border-red-500/15 text-sm text-red-300/80"
                  >
                    {error}
                  </motion.div>
                )}

                {/* Generate button */}
                {loading ? (
                  <LoadingState />
                ) : (
                  <motion.button
                    onClick={handleGenerate}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-all duration-300"
                  >
                    <Sparkles className="w-4 h-4" />
                    Generate Cinematic Storyboard
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                )}

                {/* Features hint */}
                {!loading && (
                  <div className="flex items-center justify-center gap-6 pt-4">
                    {['22 Frames', 'Image Prompts', 'Video Prompts', 'Export'].map((label) => (
                      <span
                        key={label}
                        className="text-[10px] text-white/20 font-medium uppercase tracking-wider"
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
