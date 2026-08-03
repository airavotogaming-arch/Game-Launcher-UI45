import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Search, Gamepad2, UtensilsCrossed, AppWindow, Settings,
  MessageCircle, Music, Tv, Radio, Video, Globe, Mic, Monitor,
  Sliders, Shield, Play, X, Star,
  ExternalLink,
} from 'lucide-react';

interface AppEntry {
  id: number;
  name: string;
  category: string;
  icon: React.ElementType;
  color: string;
  desc: string;
  fullDesc: string;
  badge?: string;
  version?: string;
  developer?: string;
}

const APPS: AppEntry[] = [
  { id: 1,  name: 'Discord',        category: 'Communication', icon: MessageCircle, color: '#5865F2', desc: 'Chat, call, and hang out with friends while gaming', fullDesc: 'Discord is the easiest way to talk over voice, video, and text. Chat, hang out, and stay close with your friends and communities. Create your own private server or join thousands of public servers.', badge: 'Popular', version: '1.0.9173', developer: 'Discord Inc.' },
  { id: 2,  name: 'Spotify',        category: 'Music',         icon: Music,         color: '#1DB954', desc: 'Stream millions of songs and podcasts', fullDesc: 'Spotify is a digital music, podcast, and video service that gives you access to millions of songs and other content from creators around the world. Listen to the right music, wherever you are.', badge: 'Popular', version: '1.2.48', developer: 'Spotify AB' },
  { id: 3,  name: 'Netflix',        category: 'Entertainment', icon: Tv,            color: '#E50914', desc: 'Stream movies, series, and originals', fullDesc: 'Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more — on thousands of internet-connected devices. Watch as much as you want, whenever you want.', version: '8.114', developer: 'Netflix, Inc.' },
  { id: 4,  name: 'Twitch',         category: 'Streaming',     icon: Radio,         color: '#9146FF', desc: 'Watch and stream live gaming content', fullDesc: "Twitch is an interactive live streaming service for content spanning gaming, entertainment, sports, music, and more. Watch alongside millions of others and chat, interact, and make friends with people who share your interests.", badge: 'Popular', version: '15.4.1', developer: 'Twitch Interactive, Inc.' },
  { id: 5,  name: 'OBS Studio',     category: 'Utilities',     icon: Video,         color: '#51A0D5', desc: 'Record and broadcast your gameplay', fullDesc: 'OBS Studio is free and open source software for video recording and live streaming. Download and start streaming quickly and easily on Windows, Mac or Linux. Share your gaming sessions with the world in real time.', version: '30.2.2', developer: 'OBS Project' },
  { id: 6,  name: 'Chrome',         category: 'Utilities',     icon: Globe,         color: '#4285F4', desc: 'Fast and secure web browsing', fullDesc: "Google Chrome is a fast, easy to use, and secure web browser. Designed for Android, Chrome brings you personalised news articles, quick links to your favourite sites, and built-in security on all your devices.", version: '128.0.6613', developer: 'Google LLC' },
  { id: 7,  name: 'TeamSpeak',      category: 'Communication', icon: Mic,           color: '#09B1FF', desc: 'Low-latency voice communication for teams', fullDesc: 'TeamSpeak is a voice over Internet Protocol (VoIP) application software that allows users to speak on a chat channel with fellow computer users. It uses a client–server architecture where users run the client software to connect to a server.', version: '3.6.2', developer: 'TeamSpeak Systems GmbH' },
  { id: 8,  name: 'NVIDIA App',     category: 'Utilities',     icon: Monitor,       color: '#76B900', desc: 'GPU drivers, ShadowPlay, and performance tools', fullDesc: 'The NVIDIA App is the new home for your GeForce drivers, NVIDIA Overlay, and ShadowPlay. Capture, share, and optimize your gaming experience with one unified application for all your NVIDIA needs.', badge: 'New', version: '11.0.0.163', developer: 'NVIDIA Corporation' },
  { id: 9,  name: 'MSI Afterburner',category: 'Utilities',     icon: Sliders,       color: '#CC2200', desc: 'Overclock and monitor your GPU in real time', fullDesc: 'MSI Afterburner is the ultimate graphics card utility, providing you with full control of your graphics cards. It also provides an incredibly detailed overview of your hardware and comes with some additional features such as customizing fan profiles and benchmarking.', version: '4.6.6', developer: 'MSI & RivaTuner' },
  { id: 10, name: 'Overwolf',       category: 'Gaming',        icon: Shield,        color: '#FF6600', desc: 'In-game overlays, stats, and capture tools', fullDesc: 'Overwolf is an open platform for building gaming apps. Get real-time stats, overlays, and all the tools you need to enhance your gaming sessions — without alt-tabbing or slowing down your game.', version: '0.265.6.7', developer: 'Overwolf Ltd.' },
  { id: 11, name: 'YouTube',        category: 'Entertainment', icon: Play,          color: '#FF0000', desc: 'Watch gaming guides, reviews, and videos', fullDesc: 'YouTube is a free video-sharing website that makes it easy to watch online videos. You can even create and upload your own videos to share with family, friends, and the world. Browse gaming tutorials, reviews, livestreams, and more.', version: '19.28.34', developer: 'Google LLC' },
  { id: 12, name: 'Voicemod',       category: 'Communication', icon: Mic,           color: '#00E5BC', desc: 'Real-time voice changer and soundboard', fullDesc: 'Voicemod is a real-time voice changer and soundboard that works with any application. Change your voice with funny effects and use the soundboard to entertain your friends during online gaming sessions or streams.', badge: 'New', version: '2.40.0.0', developer: 'Voicemod S.L.' },
];

const CATEGORIES = ['All', 'Communication', 'Entertainment', 'Music', 'Streaming', 'Utilities', 'Gaming'];

// --- APP DETAIL POPUP ---
function AppDetailModal({ app, onClose }: { app: AppEntry; onClose: () => void }) {
  const Icon = app.icon;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 24 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="absolute inset-x-24 inset-y-14 z-50 flex flex-col rounded-3xl overflow-hidden
                   bg-[#0d0f14] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.9)] max-w-2xl mx-auto"
      >
        {/* Header band */}
        <div
          className="relative h-32 shrink-0 flex items-center px-8 gap-6"
          style={{ background: `linear-gradient(135deg, ${app.color}22 0%, ${app.color}08 100%)`, borderBottom: `1px solid ${app.color}25` }}
        >
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl shrink-0"
            style={{ backgroundColor: app.color + '22', border: `2px solid ${app.color}50` }}
          >
            <Icon className="w-10 h-10" style={{ color: app.color }} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-2xl font-bold text-white">{app.name}</h2>
              {app.badge && (
                <span className={`px-2 py-0.5 rounded-[4px] text-[9px] font-bold uppercase tracking-wider border leading-none ${
                  app.badge === 'New'
                    ? 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10'
                    : 'border-purple-500/40 text-purple-300 bg-purple-500/10'
                }`}>
                  {app.badge}
                </span>
              )}
            </div>
            <p className="text-white/40 text-sm">{app.category}</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar">
          {/* Meta row */}
          <div className="flex items-center gap-6 mb-6 pb-6 border-b border-white/8">
            {app.developer && (
              <div>
                <p className="text-white/30 text-[10px] uppercase tracking-wider mb-0.5">Developer</p>
                <p className="text-white/70 text-sm">{app.developer}</p>
              </div>
            )}
            {app.version && (
              <div>
                <p className="text-white/30 text-[10px] uppercase tracking-wider mb-0.5">Version</p>
                <p className="text-white/70 text-sm">{app.version}</p>
              </div>
            )}
          </div>

          {/* Full description */}
          <p className="text-white/70 text-base leading-relaxed mb-8">{app.fullDesc}</p>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <button
              className="group flex items-center gap-2 h-12 px-8 rounded-full font-semibold tracking-wide transition-all hover:scale-105 active:scale-95 text-white"
              style={{ backgroundColor: app.color, boxShadow: `0 0 24px ${app.color}55` }}
            >
              <ExternalLink className="w-4 h-4" />
              OPEN APP
            </button>
            <button
              onClick={onClose}
              className="h-12 px-6 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white/60 hover:text-white text-sm font-medium transition-all"
            >
              Back
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}

interface Props {
  onBack: () => void;
  onNavigate: (page: 'home' | 'games' | 'apps' | 'food') => void;
}

export default function AppsPage({ onBack, onNavigate }: Props) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedApp, setSelectedApp] = useState<AppEntry | null>(null);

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
            onClick={() => onNavigate('food')}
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
                      onClick={() => setSelectedApp(app)}
                      className="group flex-1 max-w-[220px] p-5 rounded-2xl border border-white/8 bg-white/3 hover:bg-white/6 hover:border-white/20 transition-all text-left hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
                    >
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3 shadow-lg transition-transform duration-300 group-hover:scale-110"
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
                        onClick={() => setSelectedApp(app)}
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
                              <ExternalLink className="w-3.5 h-3.5 text-white" />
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

      {/* App detail popup */}
      <AnimatePresence>
        {selectedApp && (
          <AppDetailModal
            key={selectedApp.id}
            app={selectedApp}
            onClose={() => setSelectedApp(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
