import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Search, Gamepad2, Star, Play,
  UtensilsCrossed, AppWindow, Settings, X,
} from 'lucide-react';

const GAMES = [
  { id: 1, title: "Cyberpunk 2077", badge: "Most Played", coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg", heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/library_hero.jpg", logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/logo.png", tags: ["RPG", "Open World", "Cyberpunk"], publisher: "CD PROJEKT RED", rating: 4.8, description: "An open-world, action-adventure RPG set in the megalopolis of Night City, where you play as a mercenary outlaw chasing immortality amidst a world of corporate espionage and street warfare." },
  { id: 2, title: "Grand Theft Auto V", badge: "Most Played", coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg", heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/library_hero.jpg", logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/logo.png", tags: ["Action", "Open World", "Multiplayer"], publisher: "Rockstar Games", rating: 4.7, description: "When a young street hustler, a retired bank robber, and a terrifying psychopath find themselves entangled with the most frightening criminal forces in Los Santos, they must pull off a series of dangerous heists to survive." },
  { id: 3, title: "Valorant", badge: "Most Recent", coverUrl: "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game-pro/b0807e131a84b2227f39f5ee7f99d93b-576x324.jpg", heroUrl: "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game-pro/dc39ec90bba7a19df2f2bade0dfdabf1e6c3e289-3840x2160.jpg", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Valorant_logo_-_pink_color_version.svg/512px-Valorant_logo_-_pink_color_version.svg.png", tags: ["FPS", "Tactical", "Hero Shooter"], publisher: "Riot Games", rating: 4.6, description: "A 5v5 character-based tactical shooter set in the near future. Precise gunplay meets unique agent abilities in a fierce competition where one bullet can mean the difference between victory and defeat." },
  { id: 4, title: "Apex Legends", badge: "Trending", coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg", heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/library_hero.jpg", logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/logo.png", tags: ["Battle Royale", "FPS", "Free to Play"], publisher: "Electronic Arts", rating: 4.4, description: "A free-to-play battle royale hero shooter where legendary competitors fight for glory, fame, and fortune on the fringes of the Frontier. Squad up and master each legend's unique abilities to claim victory." },
  { id: 5, title: "Elden Ring", badge: "Most Recent", coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg", heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_hero.jpg", logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/logo.png", tags: ["Action RPG", "Soulslike", "Dark Fantasy"], publisher: "BANDAI NAMCO", rating: 4.9, description: "Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring. An action RPG set in a vast, dark fantasy open world crafted by Hidetaka Miyazaki and George R.R. Martin." },
  { id: 6, title: "The Witcher 3", badge: "Promoted", coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg", heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/library_hero.jpg", logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/logo.png", tags: ["RPG", "Open World", "Story Rich"], publisher: "CD PROJEKT RED", rating: 4.9, description: "A story-driven, open world RPG set in a visually stunning fantasy universe full of meaningful choices and impactful consequences. Play as Geralt of Rivia and hunt down a child of prophecy." },
  { id: 7, title: "Red Dead Redemption 2", badge: "Promoted", coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg", heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/library_hero.jpg", logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/logo.png", tags: ["Western", "Open World", "Story Rich"], publisher: "Rockstar Games", rating: 4.8, description: "America, 1899. The age of outlaws and gunslingers is drawing to a close. Arthur Morgan and the Van der Linde gang must rob, steal, and fight to survive across the vast and rugged expanse of America." },
  { id: 8, title: "Dota 2", badge: "Most Played", coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg", heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/library_hero.jpg", logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/logo.png", tags: ["MOBA", "Strategy", "Free to Play"], publisher: "Valve", rating: 4.3, description: "Every day, millions of players worldwide enter battle as one of over a hundred Dota heroes. The perfect balance of strategy and action, Dota 2 is one of the most complex and rewarding games ever made." },
  { id: 9, title: "Hades", badge: "Trending", coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg", heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/library_hero.jpg", logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/logo.png", tags: ["Rogue-lite", "Hack and Slash", "Action"], publisher: "Supergiant Games", rating: 4.9, description: "Defy the god of the dead as you hack and slash out of the Underworld in this rogue-like dungeon crawler. Each run reveals more of an award-winning story, backed by an incredible original soundtrack." },
  { id: 10, title: "Rust", badge: "Trending", coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/252490/header.jpg", heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/252490/library_hero.jpg", logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/252490/logo.png", tags: ["Survival", "Multiplayer", "Crafting"], publisher: "Facepunch Studios", rating: 4.2, description: "The only aim in Rust is to survive. Everything wants you to die — the environment, other players, and even the wildlife. Gather resources, build a base, and outlast everyone else on the server." },
  { id: 11, title: "Counter-Strike 2", badge: "Trending", coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg", heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_hero.jpg", logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/logo.png", tags: ["FPS", "Competitive", "Tactical"], publisher: "Valve", rating: 4.5, description: "The world's most popular tactical shooter gets a full upgrade to the Source 2 engine. CS2 brings enhanced visuals, responsive smoke grenades, and improved subtick networking to the iconic franchise." },
  { id: 12, title: "Fortnite", badge: "Promoted", coverUrl: "https://cdn2.unrealengine.com/egs-fortnite-epicgames-ic1-400x400-a780c7c7c9de.jpg", heroUrl: "https://cdn2.unrealengine.com/fortnite-chapter5-s4-keyart-1920x1080-1920x1080-e3c4a3c2ca3e.jpg", logoUrl: "https://cdn2.unrealengine.com/Fortnite/fortnite-game/en-US/gamehub/07BR_GameHub_KeyArt_1920x1080-1920x1080-d7b5a36c48dd.jpg", tags: ["Battle Royale", "Building", "Free to Play"], publisher: "Epic Games", rating: 4.1, description: "Drop in, squad up, and compete to be the last one standing in ever-evolving Battle Royale. Build, explore, create, and survive — with hundreds of millions of players across all platforms." },
];

function getBadgeStyle(badge: string) {
  switch (badge) {
    case 'Most Played': return 'border-amber-500/40 text-amber-300 bg-amber-500/10';
    case 'Most Recent': return 'border-blue-500/40 text-blue-300 bg-blue-500/10';
    case 'Promoted':    return 'border-purple-500/40 text-purple-300 bg-purple-500/10';
    case 'Trending':    return 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10';
    default:            return 'border-white/20 text-white/70 bg-white/5';
  }
}

type Game = typeof GAMES[0];

// --- GAME DETAIL POPUP ---
function GameDetailModal({ game, onClose, onPlay }: { game: Game; onClose: () => void; onPlay: (g: Game) => void }) {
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
        className="absolute inset-x-16 inset-y-10 z-50 flex flex-col rounded-3xl overflow-hidden
                   bg-[#0d0f14] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.9)]"
      >
        {/* Hero */}
        <div className="relative h-72 shrink-0 overflow-hidden">
          <img
            src={game.heroUrl}
            alt={game.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f14] via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-all"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Badge */}
          <div className="absolute top-5 left-5">
            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getBadgeStyle(game.badge)}`}>
              {game.badge}
            </span>
          </div>

          {/* Logo / title */}
          <div className="absolute bottom-6 left-8">
            <img
              src={game.logoUrl}
              alt={game.title}
              className="max-w-[260px] max-h-[100px] w-auto h-auto object-contain object-left drop-shadow-2xl mb-2"
              onError={(e) => {
                const img = e.currentTarget as HTMLImageElement;
                img.style.display = 'none';
                const fb = img.nextElementSibling as HTMLElement;
                if (fb) fb.style.display = 'block';
              }}
            />
            <h2 className="text-3xl font-bold text-white drop-shadow-lg" style={{ display: 'none' }}>{game.title}</h2>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar">
          {/* Meta */}
          <div className="flex items-center gap-6 mb-6 pb-6 border-b border-white/8">
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-white font-semibold text-sm">{game.rating}</span>
              <span className="text-white/30 text-xs">rating</span>
            </div>
            <span className="text-white/30 text-xs">•</span>
            <span className="text-white/50 text-sm">{game.publisher}</span>
          </div>

          {/* Description */}
          <p className="text-white/70 text-base leading-relaxed mb-6">{game.description}</p>

          {/* Tags */}
          <div className="flex gap-2 flex-wrap mb-8">
            {game.tags.map(tag => (
              <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 text-xs">
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => { onPlay(game); onClose(); }}
              className="group flex items-center gap-2 h-12 px-8 rounded-full bg-white text-black font-semibold tracking-wide hover:bg-white/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.25)]"
            >
              <Play className="w-4 h-4 fill-current" />
              PLAY NOW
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
  onSelectGame: (game: Game) => void;
  onNavigate: (page: 'home' | 'games' | 'apps' | 'food') => void;
}

export default function GamesPage({ onBack, onSelectGame, onNavigate }: Props) {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  const TAGS = ['All', 'Most Played', 'Most Recent', 'Trending', 'Promoted', 'FPS', 'RPG', 'Open World', 'Battle Royale', 'Free to Play'];

  const filtered = GAMES.filter(g => {
    const matchSearch = g.title.toLowerCase().includes(search.toLowerCase()) ||
      g.publisher.toLowerCase().includes(search.toLowerCase());
    const matchTag = activeTag === 'All' || g.badge === activeTag || g.tags.includes(activeTag);
    return matchSearch && matchTag;
  });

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
            onClick={() => onNavigate('apps')}
            className="w-10 h-10 flex items-center justify-center text-white/40 hover:text-white transition-colors hover:scale-110"
            title="Apps"
          >
            <AppWindow className="w-5 h-5" />
          </button>
          <button
            className="w-10 h-10 flex items-center justify-center text-white transition-colors"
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
              <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Library</p>
              <h1 className="text-4xl font-bold text-white tracking-tight">Games</h1>
            </div>
            <span className="text-white/30 text-sm">{filtered.length} games</span>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search games or publishers…"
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

          {/* Tag filters */}
          <div className="flex gap-2 flex-wrap">
            {TAGS.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  activeTag === tag
                    ? 'bg-purple-600/40 border-purple-500/60 text-purple-200'
                    : 'bg-white/5 border-white/8 text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Game Grid */}
        <div className="flex-1 overflow-y-auto p-10 no-scrollbar">
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              <motion.div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {filtered.map((game, i) => (
                  <motion.button
                    key={game.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.03, duration: 0.2 }}
                    onClick={() => setSelectedGame(game)}
                    onMouseEnter={() => setHoveredId(game.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="group relative rounded-2xl overflow-hidden border border-white/8 hover:border-white/25 transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.7)] hover:scale-[1.03] text-left"
                  >
                    {/* Cover image */}
                    <div className="aspect-[16/9] relative overflow-hidden">
                      <img
                        src={game.heroUrl}
                        alt={game.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = game.coverUrl; }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                      {/* Play overlay on hover */}
                      <AnimatePresence>
                        {hoveredId === game.id && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex items-center justify-center bg-black/30"
                          >
                            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                              <Play className="w-5 h-5 text-white fill-white" />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Info */}
                    <div className="p-3 bg-[#13151c]">
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <p className="text-white text-sm font-semibold leading-tight truncate">{game.title}</p>
                        <div className="flex items-center gap-0.5 shrink-0">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          <span className="text-amber-400 text-[11px] font-medium">{game.rating}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-white/40 text-[11px] truncate">{game.publisher}</p>
                        <span className={`inline-flex px-1.5 py-0.5 rounded-[4px] text-[9px] font-bold uppercase tracking-wider border leading-none ${getBadgeStyle(game.badge)}`}>
                          {game.badge}
                        </span>
                      </div>
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {game.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="px-1.5 py-0.5 rounded-md bg-white/5 text-white/40 text-[10px]">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-white/20">
                <Gamepad2 className="w-12 h-12 mb-4" />
                <p className="text-base">No games found</p>
                <button onClick={() => { setSearch(''); setActiveTag('All'); }} className="mt-3 text-purple-400 text-sm hover:underline">
                  Clear filters
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Game detail popup */}
      <AnimatePresence>
        {selectedGame && (
          <GameDetailModal
            key={selectedGame.id}
            game={selectedGame}
            onClose={() => setSelectedGame(null)}
            onPlay={(g) => { onSelectGame(g); onBack(); }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
