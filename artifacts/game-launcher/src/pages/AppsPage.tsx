import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Search, Gamepad2, UtensilsCrossed, AppWindow, Settings,
  MessageCircle, Music, Tv, Radio, Video, Globe, Mic, Monitor,
  Sliders, Shield, Play, X, Star,
} from 'lucide-react';

interface AppEntry {
  id: number;
  name: string;
  category: string;
  icon: React.ElementType;
  color: string;
  desc: string;
  badge?: string;
}

const APPS: AppEntry[] = [
  { id: 1,  name: 'Discord',        category: 'Communication', icon: MessageCircle, color: '#5865F2', desc: 'Chat, call, and hang out with friends while gaming', badge: 'Popular' },
  { id: 2,  name: 'Spotify',        category: 'Music',         icon: Music,         color: '#1DB954', desc: 'Stream millions of songs and podcasts', badge: 'Popular' },
  { id: 3,  name: 'Netflix',        category: 'Entertainment', icon: Tv,            color: '#E50914', desc: 'Stream movies, series, and originals' },
  { id: 4,  name: 'Twitch',         category: 'Streaming',     icon: Radio,         color: '#9146FF', desc: 'Watch and stream live gaming content', badge: 'Popular' },
  { id: 5,  name: 'OBS Studio',     category: 'Utilities',     icon: Video,         color: '#51A0D5', desc: 'Record and broadcast your gameplay' },
  { id: 6,  name: 'Chrome',         category: 'Utilities',     icon: Globe,         color: '#4285F4', desc: 'Fast and secure web browsing' },
  { id: 7,  name: 'TeamSpeak',      category: 'Communication', icon: Mic,           color: '#09B1FF', desc: 'Low-latency voice communication for teams' },
  { id: 8,  name: 'NVIDIA App',     category: 'Utilities',     icon: Monitor,       color: '#76B900', desc: 'GPU drivers, ShadowPlay, and performance tools', badge: 'New' },
  { id: 9,  name: 'MSI Afterburner',category: 'Utilities',     icon: Sliders,       color: '#CC2200', desc: 'Overclock and monitor your GPU in real time' },
  { id: 10, name: 'Overwolf',       category: 'Gaming',        icon: Shield,        color: '#FF6600', desc: 'In-game overlays, stats, and capture tools' },
  { id: 11, name: 'YouTube',        category: 'Entertainment', icon: Play,          color: '#FF0000', desc: 'Watch gaming guides, reviews, and videos' },
  { id: 12, name: 'Voicemod',       category: 'Communication', icon: Mic,           color: '#00E5BC', desc: 'Real-time voice changer and soundboard', badge: 'New' },
];

const CATEGORIES = ['All', 'Communication', 'Entertainment', 'Music', 'Streaming', 'Utilities', 'Gaming'];

interface Props {
  onBack: () => void;
  onNavigate: (page: 'home' | 'games' | 'apps') => void;
}

export default function AppsPage({ onBack, onNavigate }: Props) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filtered = APPS.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || a.category === activeCategory;
    return matchSearch && matchCat;
  });

  const featured = APPS.filter(a => a.badge === 'Popular');

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 60 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="absolute inset-0 z-50 bg-[#0d0f14] flex overflow-hidden"
    >
      {/* Left nav sidebar */}
      <div className="w-20 shrink-0 flex flex-col items-center justify-between py-6 border-r border-white/5">
        <button
          onClick={onBack}
          className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center gap-6">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 flex items-center justify-center text-white/40 hover:text-white transition-colors hover:scale-110"
            title="Food"
          >
            <UtensilsCrossed className="w-5 h-5" />
          </button>
          <button
            className="w-10 h-10 flex items-center justify-center text-white transition-colors"
            title="Apps"
          >
            <AppWindow className="w-5 h-5" />
          </button>
          <button
            onClick={() => onNavigate('games')}
            className="w-10 h-10 flex items-center justify-center text-white/40 hover:text-white transition-colors hover:scale-110"
            title="Games"
          >
            <Gamepad2 className="w-5 h-5" />
          </button>
        </div>

        <button className="w-10 h-10 flex items-center justify-center text-white/40 hover:text-white transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-10 pt-8 pb-6 border-b border-white/5 shrink-0">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Hub</p>
              <h1 className="text-4xl font-bold text-white tracking-tight">Apps</h1>
            </div>
            <span className="text-white/30 text-sm">{APPS.length} apps installed</span>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search apps…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-white placeholder-white/25 text-sm outline-none focus:border-purple-500/50 focus:bg-white/8 transition-all"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category filters */}
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  activeCategory === cat
                    ? 'bg-purple-600/40 border-purple-500/60 text-purple-200'
                    : 'bg-white/5 border-white/8 text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          {/* Featured row — only when not filtering */}
          {activeCategory === 'All' && !search && (
            <div className="px-10 pt-8 pb-6 border-b border-white/5">
              <h2 className="text-white/50 text-xs uppercase tracking-widest mb-4">Featured</h2>
              <div className="flex gap-4">
                {featured.map((app, i) => {
                  const Icon = app.icon;
                  return (
                    <motion.button
                      key={app.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="group flex-1 max-w-[220px] p-5 rounded-2xl border border-white/8 bg-white/3 hover:bg-white/6 hover:border-white/20 transition-all text-left hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
                    >
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3 shadow-lg"
                        style={{ backgroundColor: app.color + '25', border: `1px solid ${app.color}40` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: app.color }} />
                      </div>
                      <p className="text-white font-semibold text-sm mb-1">{app.name}</p>
                      <p className="text-white/40 text-xs leading-relaxed line-clamp-2">{app.desc}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-300 text-[10px] font-semibold">
                          {app.badge}
                        </span>
                        <span className="text-white/25 text-[10px]">{app.category}</span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}

          {/* All apps grid */}
          <div className="px-10 py-8">
            {!search && activeCategory === 'All' && (
              <h2 className="text-white/50 text-xs uppercase tracking-widest mb-5">All Apps</h2>
            )}
            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? (
                <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                  {filtered.map((app, i) => {
                    const Icon = app.icon;
                    return (
                      <motion.button
                        key={app.id}
                        layout
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ delay: i * 0.03, duration: 0.2 }}
                        onMouseEnter={() => setHoveredId(app.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        className="group flex items-center gap-4 p-4 rounded-2xl border border-white/8 bg-white/3 hover:bg-white/6 hover:border-white/20 transition-all text-left hover:shadow-[0_6px_24px_rgba(0,0,0,0.5)]"
                      >
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-md transition-transform duration-300 group-hover:scale-110"
                          style={{ backgroundColor: app.color + '22', border: `1px solid ${app.color}35` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: app.color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className="text-white text-sm font-semibold truncate">{app.name}</p>
                            {app.badge && (
                              <span className={`shrink-0 px-1.5 py-0.5 rounded-[4px] text-[9px] font-bold uppercase tracking-wider border leading-none ${
                                app.badge === 'New'
                                  ? 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10'
                                  : 'border-purple-500/40 text-purple-300 bg-purple-500/10'
                              }`}>
                                {app.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-white/35 text-[11px] truncate">{app.desc}</p>
                          <p className="text-white/20 text-[10px] mt-0.5">{app.category}</p>
                        </div>

                        <AnimatePresence>
                          {hoveredId === app.id && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.8 }}
                              className="shrink-0 w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center"
                            >
                              <Play className="w-3.5 h-3.5 text-white fill-white" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    );
                  })}
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-white/20">
                  <AppWindow className="w-12 h-12 mb-4" />
                  <p className="text-base">No apps found</p>
                  <button onClick={() => { setSearch(''); setActiveCategory('All'); }} className="mt-3 text-purple-400 text-sm hover:underline">
                    Clear filters
                  </button>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
