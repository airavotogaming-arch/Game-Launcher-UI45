import React, { useState, useEffect, useRef, useCallback } from 'react';
import Hls from 'hls.js';
import GamesPage from './pages/GamesPage';
import { discoverInstalledGames, type DiscoveredGame } from './installedGames';
import type { TaskbarPreviewItem } from './components/TaskbarPreview';
import TaskbarPreview, { type SwitcherApp } from './components/TaskbarPreview';
import AppsPage from './pages/AppsPage';
import FoodPage from './pages/FoodPage';
import AdCarousel, { type AdSlide } from './components/AdCarousel';
import { getSteamGridDbAssets, refreshGameAssets, type SteamGridDbAssets } from './gameAssets';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Star, ChevronDown, ChevronRight,
  Users, ArrowUpRight, Settings, X, Search, Gamepad2, Bell, BellRing, Megaphone, Shield,
  Clock, LogOut,
  UtensilsCrossed, AppWindow, Trophy, Sparkles, Newspaper,
  Monitor, Volume2, Wifi, WifiOff, HardDrive, Sliders, Cpu, Keyboard,
  BatteryMedium, Signal, Bluetooth, RefreshCw, ExternalLink, Download, VolumeX, Globe, AlertTriangle, LoaderCircle,
  Image as ImageIcon, Video, QrCode, ArrowLeft, Info
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';

// --- DATA ---
const GAMES = [
  {
    id: 13,
    title: "Roblox",
    badge: "Trending",
    description: "Explore millions of immersive experiences created by a global community, or build and share your own.",
    coverUrl: "https://i.ytimg.com/vi/eAvXhNlO-rA/hqdefault.jpg",
    heroUrl: "https://i.ytimg.com/vi/eAvXhNlO-rA/maxresdefault.jpg",
    logoUrl: "https://i.ytimg.com/vi/eAvXhNlO-rA/hqdefault.jpg",
    videoUrl: "",
    youtubeVideoId: "eAvXhNlO-rA",
    tags: ["Platform", "Multiplayer", "Free to Play"],
    publisher: "Roblox Corporation",
    rating: 4.5,
  },
  {
    id: 1,
    title: "Cyberpunk 2077",
    badge: "Most Played",
    description: "An open-world, action-adventure RPG set in the megalopolis of Night City, where you play as a mercenary outlaw chasing immortality.",
    coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/library_hero.jpg",
    logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/logo.png",
    videoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/257081132/movie480_vp9.webm",
    tags: ["RPG", "Open World", "Cyberpunk"],
    publisher: "CD PROJEKT RED",
    rating: 4.8,
  },
  {
    id: 2,
    title: "Grand Theft Auto V",
    badge: "Most Played",
    description: "When a young street hustler, a retired bank robber, and a terrifying psychopath find themselves entangled with the most frightening criminal forces in Los Santos.",
    coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg",
    heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/library_hero.jpg",
    logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/logo.png",
    videoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/2035420/movie480.webm",
    tags: ["Action", "Open World", "Multiplayer"],
    publisher: "Rockstar Games",
    rating: 4.7,
  },
  {
    id: 3,
    title: "Valorant",
    badge: "Most Recent",
    description: "A 5v5 character-based tactical shooter set in the near future. Precise gunplay meets unique agent abilities in a fierce competition.",
    coverUrl: "https://images.igdb.com/igdb/image/upload/t_1080p/cocqbp.jpg",
    heroUrl: "https://images.igdb.com/igdb/image/upload/t_1080p/ar5iqo.jpg",
    logoUrl: "https://cdn2.steamgriddb.com/logo/112a8e92dcedcda4237de18e9126b2d2.png",
    videoUrl: "https://cmsassets.rgpub.io/sanity/files/dsfx7636/news_live/74d9d9fd8664d1c431b4b82d007f968eacb3e8b4.mp4?accountingTag=VAL",
    tags: ["FPS", "Tactical", "Hero Shooter"],
    publisher: "Riot Games",
    rating: 4.6,
  },
  {
    id: 4,
    title: "Apex Legends",
    badge: "Trending",
    description: "A free-to-play battle royale hero shooter where legendary competitors fight for glory, fame, and fortune on the fringes of the Frontier.",
    coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg",
    heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/library_hero.jpg",
    logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/logo.png",
    videoUrl: "https://video.akamai.steamstatic.com/store_trailers/1172470/756891131/fee6a815b821b7a2d21ecba7f994564efe82cd12/1793730568/hls_264_master.m3u8?t=1793731323",
    tags: ["Battle Royale", "FPS", "Free to Play"],
    publisher: "Electronic Arts",
    rating: 4.4,
  },
  {
    id: 5,
    title: "Elden Ring",
    badge: "Most Recent",
    description: "Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring.",
    coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_hero.jpg",
    logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/logo.png",
    videoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/256875461/movie480_vp9.webm",
    tags: ["Action RPG", "Soulslike", "Dark Fantasy"],
    publisher: "BANDAI NAMCO",
    rating: 4.9,
  },
  {
    id: 6,
    title: "The Witcher 3",
    badge: "Promoted",
    description: "A story-driven, open world RPG set in a visually stunning fantasy universe full of meaningful choices.",
    coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg",
    heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/library_hero.jpg",
    logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/logo.png",
    videoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/256927226/movie480_vp9.webm",
    tags: ["RPG", "Open World", "Story Rich"],
    publisher: "CD PROJEKT RED",
    rating: 4.9,
  },
  {
    id: 7,
    title: "Red Dead Redemption 2",
    badge: "Promoted",
    description: "America, 1899. An outlaw on the run must navigate a rapidly changing world.",
    coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg",
    heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/library_hero.jpg",
    logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/logo.png",
    videoUrl: "https://video.akamai.steamstatic.com/store_trailers/1174180/254050/b2cc520c692391e65f2d09067f95001dcf4b434d/1750634049/hls_264_master.m3u8?t=1574881964",
    tags: ["Western", "Open World", "Story Rich"],
    publisher: "Rockstar Games",
    rating: 4.8,
  },
  {
    id: 8,
    title: "Dota 2",
    badge: "Most Played",
    description: "Every day, millions of players worldwide enter battle as one of over a hundred Dota heroes. The perfect balance of strategy and action.",
    coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg",
    heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/library_hero.jpg",
    logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/logo.png",
    videoUrl: "https://video.akamai.steamstatic.com/store_trailers/570/116737/313addee2092d0bd6f538d164610061ea8bbe79c/1749859757/hls_264_master.m3u8?t=1762820639",
    tags: ["MOBA", "Strategy", "Free to Play"],
    publisher: "Valve",
    rating: 4.3,
  },
  {
    id: 9,
    title: "Hades",
    badge: "Trending",
    description: "Defy the god of the dead as you hack and slash out of the Underworld in this rogue-like dungeon crawler.",
    coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg",
    heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/library_hero.jpg",
    logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/logo.png",
    videoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/256801252/movie480_vp9.webm",
    tags: ["Rogue-lite", "Hack and Slash", "Action"],
    publisher: "Supergiant Games",
    rating: 4.9,
  },
  {
    id: 10,
    title: "Rust",
    badge: "Trending",
    description: "The only aim in Rust is to survive. Everything wants you to die — the environment, other players, and even the wildlife.",
    coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/252490/header.jpg",
    heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/252490/library_hero.jpg",
    logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/252490/logo.png",
    videoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/256684736/movie480_vp9.webm",
    tags: ["Survival", "Multiplayer", "Crafting"],
    publisher: "Facepunch Studios",
    rating: 4.2,
  },
  {
    id: 11,
    title: "Counter-Strike 2",
    badge: "Trending",
    description: "The world's most popular tactical shooter gets a full upgrade with Source 2.",
    coverUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg",
    heroUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_hero.jpg",
    logoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/logo.png",
    videoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/256972298/movie480_vp9.webm",
    tags: ["FPS", "Competitive", "Tactical"],
    publisher: "Valve",
    rating: 4.5,
  },
  {
    id: 12,
    title: "Fortnite",
    badge: "Promoted",
    description: "Drop in, squad up, and compete to be the last one standing in ever-evolving Battle Royale. Build, explore, and survive with friends.",
    coverUrl: "https://images.igdb.com/igdb/image/upload/t_1080p/co5ztm.jpg",
    heroUrl: "https://cdn2.steamgriddb.com/hero/33e4954478a4c91de8be3b9feb28e972.png",
    logoUrl: "https://cdn2.steamgriddb.com/logo/c182dc5c90dc87dfee9cd309c33f19b3.png",
    videoUrl: "",
    tags: ["Battle Royale", "Building", "Free to Play"],
    publisher: "Epic Games",
    rating: 4.1,
  },

  {
    id: 14,
    title: "World War Z",
    badge: "Trending",
    description: "Battle enormous swarms of zombies in a fast-paced co-op shooter inspired by the blockbuster film.",
    coverUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/699130/header.jpg",
    heroUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/699130/library_hero.jpg",
    logoUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/699130/logo.png",
    videoUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/699130/extras/46092d809a12394f10d26aaf05ad2b76.mp4?t=1794590968",
    tags: ["Co-op", "Shooter", "Zombies"],
    publisher: "Saber Interactive",
    rating: 4.4,
  },
  {
    id: 15,
    title: "Marvel Rivals",
    badge: "Trending",
    description: "Assemble an all-star Marvel squad and battle in fast-paced 6v6 team-based hero combat.",
    coverUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2767030/header.jpg",
    heroUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2767030/library_hero.jpg",
    logoUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2767030/logo.png",
    videoUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2767030/extras/7b14c698e3cae345068fc2496c6ea627.mp4?t=1795078806",
    tags: ["Hero Shooter", "Team-Based", "Free to Play"],
    publisher: "NetEase Games",
    rating: 4.5,
  },
  {
    id: 16,
    title: "Forza Horizon 5",
    badge: "Most Recent",
    description: "Explore the vibrant open-world landscapes of Mexico in a festival of high-speed driving and hundreds of cars.",
    coverUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg",
    heroUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/library_hero.jpg",
    logoUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/logo.png",
    videoUrl: "",
    youtubeVideoId: "FYH9n37B7Yw",
    tags: ["Racing", "Open World", "Driving"],
    publisher: "Xbox Game Studios",
    rating: 4.8,
  },
  {
    id: 17,
    title: "EA SPORTS FC 25",
    badge: "Most Recent",
    description: "Take your club to victory with 5v5 Rush, FC IQ tactical control, and the world's game.",
    coverUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/ec3fb7747fd8080ef53d7686e0d98c5abe1f51f1/header.jpg?t=1788548615",
    heroUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/ss_857b4aaf3c10b2a886d60f029f32b2f86d968311.1920x1080.jpg?t=1788548615",
    logoUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/59500266e56f82c44a42f75519013aac085b05fc/capsule_231x87.jpg?t=1788548615",
    videoUrl: "",
    youtubeVideoId: "pBM2xyco_Kg",
    tags: ["Sports", "Football", "Multiplayer"],
    publisher: "Electronic Arts",
    rating: 4.2,
  },
];

// Default pinned games for the Games sidebar; user favorites are stored separately.
const PINNED_GAMES = GAMES.slice(0, 4);
const DEMO_TERMINAL_IDS = ['PC 270', 'PC 271', 'PC 272', 'PC 273'];

type SponsoredAd = { id: string; brand: string; badgeColor: string; imageUrl: string; eyebrow: string; title: string; desc: string; price: string; cta: string; redirectUrl: string };
type TournamentApiAd = SponsoredAd & { game?: string; format?: string; eventAt?: string | null; maxTeams?: number | null; entryFee?: string; prizePool?: string; status?: string; tags?: string[] };
const SPONSOR_API_URL = (import.meta.env.VITE_SPONSOR_API_URL || 'https://airavoto-game-launcher-api.onrender.com').trim().replace(/\/$/, '');
function normalizeExternalUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}
const adAsset = (file: string) => `${import.meta.env.BASE_URL}ads/${file}`;
const DEMO_TOURNAMENT_IMAGE = adAsset('tournament-portrait-01.png');
const TOURNAMENT_LANDSCAPE_ADS: AdSlide[] = [
  { image: adAsset('tournament-landscape-01.png'), eyebrow: 'ARENA SERIES · LIVE', title: 'Enter the aftershock', description: 'Three rounds. One squad. A neon arena built for clutch plays.', cta: 'Join the cup', accent: 'cyan' },
  { image: adAsset('tournament-landscape-02.png'), eyebrow: 'NIGHT CIRCUIT · OPEN', title: 'Race the redline', description: 'Lock your seat in the fastest bracket on the launcher.', cta: 'View bracket', accent: 'pink' },
  { image: adAsset('tournament-landscape-03.png'), eyebrow: 'ROOFTOP QUALIFIER', title: 'Claim the skyline', description: 'A new champion rises tonight. Registration is open now.', cta: 'Register team', accent: 'violet' },
];
const TOURNAMENT_PORTRAIT_ADS: AdSlide[] = [
  { image: adAsset('tournament-portrait-01.png'), eyebrow: 'CHAMPIONSHIP', title: 'Make your mark', description: 'High stakes, hard light, no second chances.', cta: 'Enter now', accent: 'pink' },
  { image: adAsset('tournament-portrait-02.png'), eyebrow: 'RACING DIVISION', title: 'Push past limit', description: 'Speed brackets are open for solo drivers and squads.', cta: 'See events', accent: 'cyan' },
  { image: adAsset('tournament-portrait-01.png'), eyebrow: 'COMMUNITY CUP', title: 'Your run starts here', description: 'Find a lobby, build a roster, and chase the final ring.', cta: 'Find a lobby', accent: 'violet' },
];
const STARTUP_ADS: AdSlide[] = [
  { image: adAsset('tournament-landscape-01.png'), eyebrow: 'ARENA SERIES · LIVE', title: 'Enter the aftershock', description: 'Three rounds. One squad. A neon arena built for clutch plays.', cta: 'Join the cup', accent: 'cyan' },
  { image: adAsset('food-landscape-01.png'), eyebrow: 'FUEL DROP · 20% OFF', title: 'Load in. Eat well.', description: 'Hot food, cold drinks, zero lobby downtime.', cta: 'Order fuel', accent: 'orange' },
  { image: adAsset('tournament-landscape-02.png'), eyebrow: 'NIGHT CIRCUIT · OPEN', title: 'Race the redline', description: 'Lock your seat in the fastest bracket on the launcher.', cta: 'View bracket', accent: 'pink' },
];
type LauncherNotification = { id: string; icon: typeof Trophy; tone: string; title: string; detail: string; time: string; sponsored?: boolean; redirectUrl?: string; cta?: string };
const LAUNCHER_NOTIFICATIONS: LauncherNotification[] = [
  { id: 'tournament', icon: Trophy, tone: 'text-amber-200 bg-amber-300/10', title: 'Tournament starts soon!', detail: 'Apex Legends Cup in 1 hour', time: '5m ago' },
  { id: 'reward', icon: Star, tone: 'text-yellow-200 bg-yellow-300/10', title: 'You earned a reward!', detail: '200 Credits added', time: '12m ago' },
  { id: 'friend', icon: Users, tone: 'text-sky-200 bg-sky-300/10', title: 'Friend online', detail: 'Rogue is now online', time: '18m ago' },
  { id: 'update', icon: RefreshCw, tone: 'text-violet-200 bg-violet-300/10', title: 'Update available', detail: 'Version 2.8.1 is ready', time: '25m ago' },
  { id: 'season', icon: Sparkles, tone: 'text-emerald-200 bg-emerald-300/10', title: 'Season Event Live', detail: 'Join the new event now', time: '1h ago' },
];
const DEFAULT_AD_NOTIFICATIONS: LauncherNotification[] = [
  { id: 'promo-fuel-drop', icon: Megaphone, tone: 'text-orange-200 bg-orange-300/10', title: 'Fuel Drop · 20% off', detail: 'Food and drinks are available while you play.', time: 'Sponsored', sponsored: true },
  { id: 'promo-arena-series', icon: Megaphone, tone: 'text-cyan-200 bg-cyan-300/10', title: 'Arena Series', detail: 'Check out the latest tournament and gaming offers.', time: 'Sponsored', sponsored: true },
];

const FRIENDS = [
  { name: "Alex M.", status: "online", game: "Elden Ring", avatarColor: "#e74c3c" },
  { name: "Jordan", status: "online", game: "Cyberpunk 2077", avatarColor: "#3498db" },
  { name: "Sam K.", status: "away", game: "Hades", avatarColor: "#2ecc71" },
  { name: "Riley", status: "online", game: "CS2", avatarColor: "#f39c12" },
  { name: "Casey", status: "offline", game: null, avatarColor: "#9b59b6" },
  { name: "Morgan", status: "online", game: "Witcher 3", avatarColor: "#1abc9c" },
];

const USER = { name: "White Pegasus", clan: "Night Runners", avatarColor: "#8e44ad" };
const DEMO_SESSION_PRICE = 120;
const DEMO_CREDIT_BALANCE = 1000;

// --- HELPERS ---
function getBadgeStyle(badge: string) {
  switch (badge) {
    case 'Most Played': return 'border-amber-500/40 text-amber-300 bg-amber-500/10';
    case 'Most Recent': return 'border-blue-500/40 text-blue-300 bg-blue-500/10';
    case 'Promoted':    return 'border-purple-500/40 text-purple-300 bg-purple-500/10';
    case 'Trending':    return 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10';
    default:            return 'border-white/20 text-white/70 bg-white/5';
  }
}

// Glass overlay backdrop
function GlassOverlay({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="absolute inset-0 bg-black/40 backdrop-blur-sm z-40"
      onClick={onClose}
    />
  );
}

// --- DISCOVER MODAL ---
function DiscoverModal({ onClose, onSelect, games = GAMES }: { onClose: () => void; onSelect: (g: typeof GAMES[0]) => void; games?: typeof GAMES }) {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const tags = ['All', 'FPS', 'RPG', 'Open World', 'Battle Royale', 'Strategy', 'Survival', 'Free to Play'];

  const filtered = games.filter(g => {
    const matchSearch = g.title.toLowerCase().includes(search.toLowerCase());
    const matchTag = activeTag === 'All' || g.tags.includes(activeTag);
    return matchSearch && matchTag;
  });

  return (
    <>
      <GlassOverlay onClose={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="absolute inset-x-16 inset-y-12 z-50 flex flex-col rounded-3xl overflow-hidden bg-black/50 backdrop-blur-2xl border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.8)]"
      >
        <div className="flex items-center justify-between px-8 pt-7 pb-5 border-b border-white/10 shrink-0">
          <div>
            <h2 className="font-display text-2xl font-bold text-white tracking-wide uppercase">Discover Games</h2>
            <p className="text-white/50 text-sm mt-0.5">{games.length} games in your library</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"><X className="w-4 h-4" /></button>
        </div>
        <div className="px-8 py-4 shrink-0 space-y-3 border-b border-white/5">
          <div className="relative"><Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" /><input type="text" placeholder="Search games..." value={search} onChange={e => setSearch(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-white/30 text-sm outline-none focus:border-purple-500/50 focus:bg-white/8 transition-all" /></div>
          <div className="flex gap-2 flex-wrap">{tags.map(tag => <button key={tag} onClick={() => setActiveTag(tag)} className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${activeTag === tag ? 'bg-purple-600/40 border-purple-500/60 text-purple-200' : 'bg-white/5 border-white/10 text-white/50 hover:text-white hover:bg-white/10'}`}>{tag}</button>)}</div>
        </div>
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar">
          <div className="grid grid-cols-4 gap-4">{filtered.map((game, i) => <motion.button key={game.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} onClick={() => { onSelect(game); onClose(); }} className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all hover:scale-[1.03] hover:shadow-[0_8px_30px_rgba(0,0,0,0.6)]"><div className="aspect-[3/4] relative"><img src={game.coverUrl} alt={game.title} className="w-full h-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).src = game.heroUrl; }} /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" /><div className="absolute bottom-0 left-0 right-0 p-3"><span className={`inline-flex px-1.5 py-0.5 rounded-[4px] text-[9px] font-bold uppercase tracking-wider border leading-none mb-1.5 ${getBadgeStyle(game.badge)}`}>{game.badge}</span><p className="text-white text-xs font-semibold leading-tight truncate">{game.title}</p><p className="text-white/50 text-[10px] truncate">{game.publisher}</p></div></div></motion.button>)}</div>
          {filtered.length === 0 && <div className="flex flex-col items-center justify-center h-40 text-white/30"><Gamepad2 className="w-10 h-10 mb-3" /><p className="text-sm">No games found</p></div>}
        </div>
      </motion.div>
    </>
  );
}


type StartPopupProps = {
  games: typeof GAMES; apps: NativeShortcut[]; recent: Array<{kind:'game';game:typeof GAMES[number]}|{kind:'app';app:NativeShortcut}>; ads: SponsoredAd[]; activeAdIdx: number;
  onAdIndexChange: (index:number)=>void; onClose:()=>void; onLaunchGame:(game:typeof GAMES[number])=>void; onLaunchApp:(app:NativeShortcut)=>void; onAdClick:(event:React.MouseEvent<HTMLAnchorElement>,url:string)=>void; loaded:boolean;
};
function AiravotoStartPopup({games,apps,recent,ads,activeAdIdx,onAdIndexChange,onClose,onLaunchGame,onLaunchApp,onAdClick,loaded}:StartPopupProps){
  const [tab,setTab]=useState<'Home'|'Games'|'Apps'>('Home'); const [query,setQuery]=useState('');
  const q=query.trim().toLocaleLowerCase(); const filteredGames=games.filter(game=>game.title.toLocaleLowerCase().includes(q)); const filteredApps=apps.filter(app=>app.name.toLocaleLowerCase().includes(q)); const ad=ads[activeAdIdx]??ads[0];
  const GameTile=({game}:{game:typeof GAMES[number]})=><button key={game.id} type="button" onClick={()=>{onLaunchGame(game);onClose();}} className="group flex min-w-0 flex-col items-center gap-2 rounded-2xl p-2 text-center transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"><span className="relative grid h-[72px] w-[72px] place-items-center overflow-hidden rounded-[20px] border border-white/10 bg-white/5 shadow-lg"><img src={game.coverUrl} alt="" className="h-full w-full object-cover transition group-hover:scale-105"/><span className="absolute inset-x-0 bottom-0 bg-black/65 px-1 py-0.5 text-[7px] font-bold uppercase text-emerald-100">Game</span></span><span className="w-full truncate text-[11px] font-medium text-white/85">{game.title}</span></button>;
  const AppTile=({app}:{app:NativeShortcut})=><button key={app.appId} type="button" onClick={()=>{onLaunchApp(app);onClose();}} className="group flex min-w-0 flex-col items-center gap-2 rounded-2xl p-2 text-center transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"><span className="grid h-[72px] w-[72px] place-items-center overflow-hidden rounded-[20px] border border-white/10 bg-white/5 p-3 shadow-lg transition group-hover:scale-105"><img src={app.iconDataUrl} alt="" className="h-full w-full object-contain"/></span><span className="w-full truncate text-[11px] font-medium text-white/85">{app.name}</span></button>;
  return <motion.div role="dialog" aria-modal="true" aria-label="Airavoto Start menu" initial={{opacity:0,y:18,scale:.985}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:12,scale:.985}} transition={{duration:.18}} className="absolute inset-x-[7%] inset-y-[6%] z-[180] flex flex-col overflow-hidden rounded-[30px] border border-white/15 bg-[#10131c]/95 text-white shadow-[0_36px_100px_rgba(0,0,0,.75)] backdrop-blur-3xl">
    <header className="flex items-center gap-4 border-b border-white/10 px-7 py-5"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-300 to-cyan-200 text-[#11131b] shadow-[0_0_28px_rgba(139,92,246,.25)]"><Gamepad2 className="h-6 w-6"/></div><div className="min-w-0 flex-1"><div className="text-[10px] font-bold uppercase tracking-[.24em] text-violet-200">Airavoto · Quick launch</div><div className="mt-0.5 text-xl font-semibold tracking-tight">Start</div></div><label className="relative hidden w-[min(46vw,420px)] sm:block"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search games and apps" className="h-11 w-full rounded-full border border-white/10 bg-white/[.06] pl-11 pr-4 text-sm outline-none placeholder:text-white/35 focus:border-violet-300/50 focus:bg-white/[.09]"/></label><button type="button" onClick={onClose} aria-label="Close Start menu" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-white/65 transition hover:bg-white/15 hover:text-white"><X className="h-4 w-4"/></button></header>
    <div className="px-7 pt-4 sm:hidden"><label className="relative block"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search games and apps" className="h-10 w-full rounded-full border border-white/10 bg-white/[.06] pl-11 pr-4 text-sm outline-none placeholder:text-white/35 focus:border-violet-300/50"/></label></div>
    <div className="flex min-h-0 flex-1 gap-6 px-7 py-5"><section className="flex min-w-0 flex-1 flex-col"><nav className="mb-4 flex gap-2">{(['Home','Games','Apps'] as const).map((item)=><button key={item} type="button" onClick={()=>setTab(item)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${tab===item?'border-violet-200/40 bg-violet-300/15 text-violet-100':'border-white/10 bg-white/[.03] text-white/50 hover:bg-white/10 hover:text-white'}`}>{item}{item==='Games'?<span className="ml-2 text-[10px] opacity-60">{games.length}</span>:item==='Apps'?<span className="ml-2 text-[10px] opacity-60">{apps.length}</span>:null}</button>)}</nav>
      <div className="min-h-0 flex-1 overflow-y-auto pr-1">{tab==='Home'?<><div className="mb-5 flex items-center justify-between"><div><p className="text-sm font-semibold">Recently opened</p><p className="mt-1 text-[10px] text-white/40">Jump back into a game or app</p></div><button type="button" onClick={()=>setTab('Games')} className="text-[10px] font-semibold text-violet-200 hover:text-white">Browse all</button></div>{recent.length?<div className="mb-7 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">{recent.slice(0,10).map((entry)=>entry.kind==='game'?<GameTile key={'g'+entry.game.id} game={entry.game}/>:<AppTile key={'a'+entry.app.appId} app={entry.app}/>)}</div>:<div className="mb-7 rounded-2xl border border-dashed border-white/10 px-4 py-5 text-xs text-white/40">Your recently launched items will appear here.</div>}<div className="mb-3 flex items-center justify-between"><p className="text-sm font-semibold">Installed games</p><button type="button" onClick={()=>setTab('Games')} className="text-[10px] font-semibold text-violet-200 hover:text-white">See all</button></div><div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">{(q?filteredGames:games).slice(0,10).map(game=><GameTile key={game.id} game={game}/>)}</div>{games.length===0&&<p className="py-5 text-xs text-white/40">{loaded?'No installed games found.':'Checking this PC for installed games…'}</p>}</>:tab==='Games'?<><p className="mb-3 text-sm font-semibold">Games <span className="ml-1 text-xs font-normal text-white/40">· shortcuts from this PC</span></p><div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">{filteredGames.map(game=><GameTile key={game.id} game={game}/>)}</div>{!filteredGames.length&&<p className="py-5 text-xs text-white/40">{q?'No matching games.':loaded?'No installed game shortcuts found.':'Checking this PC…'}</p>}</>:<><p className="mb-3 text-sm font-semibold">Windows apps <span className="ml-1 text-xs font-normal text-white/40">· kept separate from Games</span></p><div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">{filteredApps.map(app=><AppTile key={app.appId} app={app}/>)}</div>{!filteredApps.length&&<p className="py-5 text-xs text-white/40">{q?'No matching apps.':loaded?'No apps found on this PC.':'Apps are loading from this PC…'}</p>}</>}</div></section>
      <aside className="hidden w-[250px] shrink-0 flex-col lg:flex"><div className="mb-3 flex items-center justify-between"><div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-white/65"><Megaphone className="h-3.5 w-3.5"/> Sponsored</div><span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white/45">Offers</span></div>{ad?<div className="relative min-h-0 flex-1 overflow-hidden rounded-[22px] border border-white/10 bg-[#171923] shadow-xl"><a href={normalizeExternalUrl(ad.redirectUrl)??'#'} target="_blank" rel="noopener noreferrer" onClick={event=>onAdClick(event,ad.redirectUrl)} className="absolute inset-0" aria-label={`${ad.brand}: ${ad.title}. ${ad.cta}`}><img src={ad.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover"/><span className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/15 to-black/5"/><span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/45 px-2 py-1 text-[8px] font-bold uppercase tracking-wider">Ad · {ad.brand}</span><span className="absolute inset-x-0 bottom-0 p-4"><span className="block text-[9px] font-semibold uppercase tracking-[.16em] text-white/65">{ad.eyebrow}</span><span className="mt-1 block text-xl font-bold leading-tight">{ad.title}</span><span className="mt-1 block line-clamp-2 text-[11px] leading-4 text-white/70">{ad.desc}</span><span className="mt-3 inline-flex rounded-full bg-white px-4 py-2 text-[9px] font-bold uppercase tracking-wider text-black">{ad.cta} <ArrowUpRight className="ml-1 h-3 w-3"/></span></span></a><div className="absolute bottom-3 right-3 z-10 flex gap-1.5 rounded-full bg-black/40 p-1.5 backdrop-blur">{ads.map((item,index)=><button key={item.id} type="button" aria-label={`Show ${item.brand} offer`} onClick={()=>onAdIndexChange(index)} className={`h-1.5 rounded-full transition-all ${index===activeAdIdx?'w-4 bg-white':'w-1.5 bg-white/45'}`}/>)}</div></div>:<div className="flex flex-1 items-center justify-center rounded-[22px] border border-dashed border-white/10 text-center text-xs text-white/35">Sponsored offers appear here</div>}<p className="mt-3 text-center text-[9px] text-white/35">Esc or click × to close · Windows key opens Start</p></aside></div>
  </motion.div>;
}

// --- SETTINGS MODAL ---
const SETTINGS_SECTIONS = [
  { icon: Monitor,   label: 'Display',        desc: 'Open Windows display settings' },
  { icon: Video,     label: 'Media',          desc: 'Control game videos, artwork, and logos' },
  { icon: Volume2,   label: 'Audio',          desc: 'Windows master volume and sound settings' },
  { icon: Gamepad2,  label: 'Controllers',    desc: 'Open Windows Bluetooth and device settings' },
  { icon: Wifi,      label: 'Network',        desc: 'Wi-Fi and internet status' },
  { icon: Shield,    label: 'Privacy',        desc: 'Windows camera, microphone, and location permissions' },
  { icon: HardDrive, label: 'Storage',        desc: 'Local Windows drive space' },
  { icon: Bell,      label: 'Notifications',  desc: 'Open Windows notification settings' },
  { icon: Sliders,   label: 'Accessibility',  desc: 'Open Windows accessibility settings' },
  { icon: Keyboard,  label: 'Keyboard Shortcuts', desc: 'Quick guide to launcher hotkeys' },
  { icon: Cpu,       label: 'Device Specs', desc: 'Processor, graphics, memory, and Windows details' },
];
const SHORTCUT_GUIDE = [
  { keys: ['Alt', 'Tab'], action: 'Open app switcher', details: 'Switch between the launcher and apps opened from it.' },
  { keys: ['Ctrl', 'Alt', '1'], action: 'Recent tab', details: 'Return to the home screen and show recently opened apps and games.' },
  { keys: ['Ctrl', 'Alt', '2'], action: 'Pinned tab', details: 'Return home and show your pinned/favorite games.' },
  { keys: ['Ctrl', 'Alt', '3'], action: 'All tab', details: 'Return home and show all games.' },
  { keys: ['Ctrl', 'Alt', '4'], action: 'Apps tab', details: 'Return home and show installed Windows apps.' },
  { keys: ['Ctrl', 'Shift', 'H'], action: 'Home page', details: 'Go to the launcher home screen.' },
  { keys: ['Ctrl', 'Shift', 'G'], action: 'Games page', details: 'Open the installed-games library.' },
  { keys: ['Ctrl', 'Shift', 'A'], action: 'Apps page', details: 'Open the installed Windows apps library.' },
  { keys: ['Ctrl', 'Shift', 'F'], action: 'Food page', details: 'Open the food and ordering page.' },
  { keys: ['Ctrl', 'Alt', 'R'], action: 'Refresh installed apps', details: 'Rescan Windows shortcuts and refresh the app list.' },
  { keys: ['Ctrl', 'Alt', 'S'], action: 'Keyboard shortcut guide', details: 'Open Settings directly to this shortcut table.' },
  { keys: ['Ctrl', 'Alt', 'Enter'], action: 'Play selected game', details: 'Launch the selected game from its installed Windows shortcut.' },
  { keys: ['Esc'], action: 'Close the active overlay', details: 'Dismisses the topmost dialog, app switcher, preview, profile menu, or browse panel.' },
];

function SettingsModal({ onClose, embedded, systemControls, loading, error, initialSection, onRefresh, onSetVolume, onSetMute, onOpenWindowsSettings, mediaPreferences, onMediaPreferenceChange }: {
  onClose: () => void;
  embedded: boolean;
  systemControls: SystemControlSnapshot | null;
  loading: boolean;
  error: string | null;
  initialSection: string;
  onRefresh: () => void;
  onSetVolume: (percent: number) => void;
  onSetMute: (muted: boolean) => void;
  onOpenWindowsSettings: (page: string) => void;
  mediaPreferences: MediaPreferences;
  onMediaPreferenceChange: (key: keyof MediaPreferences, enabled: boolean) => void;
}) {
  const [active, setActive] = useState(initialSection);
  const audio = systemControls?.audio;
  const deviceSpecs = systemControls?.deviceSpecs;
  const [volumeDraft, setVolumeDraft] = useState(0);

  useEffect(() => setActive(initialSection), [initialSection]);
  useEffect(() => {
    if (audio?.volumePercent !== null && audio?.volumePercent !== undefined) setVolumeDraft(audio.volumePercent);
    if (error) setVolumeDraft(audio?.volumePercent ?? 0);
  }, [audio, error]);

  return (
    <>
      <GlassOverlay onClose={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="absolute inset-x-24 inset-y-16 z-50 flex rounded-3xl overflow-hidden
                   bg-black/50 backdrop-blur-2xl border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.8)]"
      >
        {/* Left nav */}
        <div className="w-56 shrink-0 border-r border-white/8 flex flex-col py-6">
          <div className="px-6 mb-6">
            <h2 className="font-display text-xl font-bold text-white uppercase tracking-wide">Settings</h2>
          </div>
          <div className="flex-1 overflow-y-auto no-scrollbar px-3">
            {SETTINGS_SECTIONS.map(({ icon: Icon, label }) => (
              <button
                key={label}
                onClick={() => setActive(label)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left mb-1 transition-all ${
                  active === label
                    ? 'bg-purple-600/25 border border-purple-500/30 text-white'
                    : 'text-white/50 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active === label ? 'text-purple-400' : ''}`} />
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>
          <div className="px-6 pt-4 border-t border-white/8 mt-2">
            <p className="text-white/20 text-[10px] uppercase tracking-widest">v2.4.1 Build 8042</p>
          </div>
        </div>

        {/* Right content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-8 pt-7 pb-5 border-b border-white/8 shrink-0">
            <div>
              <h3 className="text-white font-semibold text-lg">{active}</h3>
              <p className="text-white/40 text-sm">{SETTINGS_SECTIONS.find(s => s.label === active)?.desc}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={onRefresh} title="Refresh Windows status" className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all" disabled={!embedded}>
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-8 no-scrollbar space-y-5">
            {active === 'Display' && (
              <>
                <p className="text-white/50 text-sm leading-relaxed">Display resolution, refresh rate, and scaling are controlled by Windows.</p>
                <WindowsSettingButton label="Open Windows display settings" onClick={() => onOpenWindowsSettings('display')} />
              </>
            )}
            {active === 'Media' && (
              <>
                <p className="text-white/50 text-sm leading-relaxed">Choose which game visuals the launcher shows. Your choices are saved on this PC.</p>
                <MediaSettingToggle label="Game videos" description="Autoplay game background videos and allow trailers." enabled={mediaPreferences.videosEnabled} onChange={(enabled) => onMediaPreferenceChange('videosEnabled', enabled)} />
                <MediaSettingToggle label="Game artwork" description="Show game cover and hero artwork in the launcher and library." enabled={mediaPreferences.artworkEnabled} onChange={(enabled) => onMediaPreferenceChange('artworkEnabled', enabled)} />
                <MediaSettingToggle label="Game logos" description="Show game logo images; game titles remain visible when disabled." enabled={mediaPreferences.logosEnabled} onChange={(enabled) => onMediaPreferenceChange('logosEnabled', enabled)} />
              </>
            )}
            {active === 'Audio' && (
              <>
                <div className="bg-white/5 rounded-2xl p-5 border border-white/8">
                  <div className="flex justify-between items-center mb-3">
                    <span className="inline-flex items-center gap-2 text-white text-sm font-medium">{audio?.muted || audio?.volumePercent === 0 ? <VolumeX className="h-4 w-4 text-amber-200" /> : <Volume2 className={`h-4 w-4 ${audio?.available ? 'text-emerald-300' : 'text-white/35'}`} />}Master Volume</span>
                    <div className="flex items-center gap-3">
                      <span className="text-purple-400 font-bold text-sm">{audio?.volumePercent ?? '—'}{audio?.volumePercent !== null && audio?.volumePercent !== undefined ? '%' : ''}</span>
                      <button type="button" disabled={!embedded || !audio?.available} onClick={() => onSetMute(!audio?.muted)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40" aria-label={audio?.muted ? 'Unmute Windows audio' : 'Mute Windows audio'}>
                        {audio?.muted ? <Volume2 className="inline h-3.5 w-3.5" /> : <VolumeX className="inline h-3.5 w-3.5" />}
                        <span className="ml-1.5">{audio?.muted ? 'Unmute' : 'Mute'}</span>
                      </button>
                    </div>
                  </div>
                  <input
                    type="range" min={0} max={100} value={volumeDraft}
                    disabled={!embedded || !audio?.available}
                    aria-label="Windows master volume"
                    onChange={e => {
                      const percent = Number(e.target.value);
                      setVolumeDraft(percent);
                      onSetVolume(percent);
                    }}
                    className="w-full accent-purple-500 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                  />
                  <p className="mt-2 text-white/30 text-xs">Controls the Windows default output device.</p>
                </div>
                <WindowsSettingButton label="Open Windows sound settings" onClick={() => onOpenWindowsSettings('sound')} />
              </>
            )}
            {active === 'Controllers' && (
              <>
                <p className="text-white/50 text-sm leading-relaxed">Windows manages connected controllers and Bluetooth devices.</p>
                <WindowsSettingButton label="Open Windows Bluetooth settings" onClick={() => onOpenWindowsSettings('bluetooth')} />
              </>
            )}
            {active === 'Network' && (
              <>
                <SystemInfoRow icon={systemControls?.wifiConnected ? Wifi : WifiOff} status={systemControls ? systemControls.wifiConnected : null} label="Wi-Fi" value={!systemControls ? (loading ? 'Checking…' : 'Unavailable') : !systemControls.wifiAvailable ? 'Adapter unavailable' : systemControls.wifiConnected ? 'Connected' : 'Not connected'} detail={systemControls?.wifiName || 'Windows-managed wireless adapter'} />
                <SystemInfoRow icon={systemControls?.internetConnected ? Globe : WifiOff} status={systemControls ? systemControls.internetConnected : null} label="Internet" value={!systemControls ? (loading ? 'Checking…' : 'Unavailable') : systemControls.internetConnected ? 'Connected' : 'No connection'} detail="Verified with Microsoft's Windows connectivity test" />
                <WindowsSettingButton label="Open Windows Wi-Fi settings" onClick={() => onOpenWindowsSettings('network')} />
              </>
            )}
            {active === 'Privacy' && (
              <>
                <p className="text-white/50 text-sm leading-relaxed">These permissions are managed by Windows. Choose a category to review or change its system-wide access.</p>
                <WindowsSettingButton label="Camera permissions" onClick={() => onOpenWindowsSettings('camera')} />
                <WindowsSettingButton label="Microphone permissions" onClick={() => onOpenWindowsSettings('microphone')} />
                <WindowsSettingButton label="Location permissions" onClick={() => onOpenWindowsSettings('location')} />
                <WindowsSettingButton label="All Windows privacy settings" onClick={() => onOpenWindowsSettings('privacy')} />
              </>
            )}
            {active === 'Storage' && (
              <>
                {systemControls?.drives.length ? systemControls.drives.map((drive) => {
                  const total = Math.max(0, drive.totalBytes);
                  const free = Math.min(total, Math.max(0, drive.freeBytes));
                  const usedPercent = total > 0 ? Math.round(((total - free) / total) * 100) : 0;
                  return (
                    <div key={drive.drive} className="bg-white/5 rounded-2xl p-5 border border-white/8">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-white text-sm font-medium">{drive.drive} {drive.label ? `· ${drive.label}` : ''}</span>
                        <span className="text-white/45 text-xs">{formatSystemBytes(free)} free</span>
                      </div>
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-purple-500 transition-all" style={{ width: `${usedPercent}%` }} />
                      </div>
                      <p className="mt-2 text-white/30 text-xs">{formatSystemBytes(total - free)} used of {formatSystemBytes(total)}</p>
                    </div>
                  );
                }) : <SettingRow label="Local drives" value={loading ? 'Checking…' : 'No fixed drives found'} />}
                <WindowsSettingButton label="Open Windows storage settings" onClick={() => onOpenWindowsSettings('storage')} />
              </>
            )}
            {active === 'Notifications' && (
              <>
                <p className="text-white/50 text-sm leading-relaxed">Notification delivery and focus settings are controlled by Windows.</p>
                <WindowsSettingButton label="Open Windows notification settings" onClick={() => onOpenWindowsSettings('notifications')} />
              </>
            )}
            {active === 'Accessibility' && (
              <>
                <p className="text-white/50 text-sm leading-relaxed">Windows provides system accessibility options for display, input, and audio.</p>
                <WindowsSettingButton label="Open Windows accessibility settings" onClick={() => onOpenWindowsSettings('accessibility')} />
              </>
            )}
            {active === 'Keyboard Shortcuts' && (
              <>
                <p className="text-white/50 text-sm leading-relaxed">Use these shortcuts while the launcher is focused. Shortcuts are ignored while typing in a text field.</p>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[.025]">
                  <table className="w-full text-left" aria-label="Launcher keyboard shortcuts">
                    <thead className="bg-white/[.04] text-[10px] uppercase tracking-[.16em] text-white/40">
                      <tr>
                        <th scope="col" className="px-5 py-3 font-semibold">Shortcut</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Action</th>
                        <th scope="col" className="px-5 py-3 font-semibold">What it does</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SHORTCUT_GUIDE.map((shortcut) => (
                        <tr key={shortcut.action} className="border-t border-white/[.07] align-top">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5">
                              {shortcut.keys.map((key, index) => (
                                <React.Fragment key={`${shortcut.action}-${key}`}>
                                  {index > 0 && <span className="text-xs text-white/30">+</span>}
                                  <kbd className="rounded-md border border-white/15 bg-black/30 px-2 py-1 font-mono text-xs text-white/80">{key}</kbd>
                                </React.Fragment>
                              ))}
                            </div>
                          </td>
                          <td className="px-5 py-4 text-sm font-medium text-white/80">{shortcut.action}</td>
                          <td className="px-5 py-4 text-sm leading-5 text-white/45">{shortcut.details}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
            {active === 'Device Specs' && (
              <>
                <p className="text-white/50 text-sm leading-relaxed">Hardware details are read from this Windows PC. GPU memory is shown only when the graphics driver reports it.</p>
                <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
                  <DeviceSpecCard
                    icon={Cpu}
                    label="Processor"
                    value={deviceSpecs?.processor || (loading ? 'Reading device…' : 'Unavailable')}
                    detail={[
                      deviceSpecs?.cores != null ? `${deviceSpecs.cores} physical cores` : null,
                      deviceSpecs?.logicalProcessors != null ? `${deviceSpecs.logicalProcessors} logical processors` : null,
                      deviceSpecs?.maxClockMhz ? `${(deviceSpecs.maxClockMhz / 1000).toFixed(2)} GHz max` : null,
                    ].filter(Boolean).join(' · ') || 'Processor details not reported'}
                  />
                  <DeviceSpecCard
                    icon={Monitor}
                    label="Graphics"
                    value={deviceSpecs?.graphicsAdapters.length ? deviceSpecs.graphicsAdapters.map((adapter) => adapter.name).join(' · ') : (loading ? 'Reading device…' : 'Unavailable')}
                    detail={deviceSpecs?.graphicsAdapters.length
                      ? deviceSpecs.graphicsAdapters.map((adapter, index) => `GPU ${index + 1}: ${adapter.memoryBytes ? formatSystemBytes(adapter.memoryBytes) : 'VRAM not reported'}`).join(' · ')
                      : 'Windows graphics adapter details'}
                  />
                  <DeviceSpecCard
                    icon={Cpu}
                    label="Memory (RAM)"
                    value={deviceSpecs?.memoryTotalBytes ? formatSystemBytes(deviceSpecs.memoryTotalBytes) : (loading ? 'Reading device…' : 'Unavailable')}
                    detail={deviceSpecs?.memoryAvailableBytes ? `${formatSystemBytes(deviceSpecs.memoryAvailableBytes)} available at first read` : 'Installed memory reported by Windows'}
                  />
                  <DeviceSpecCard
                    icon={Monitor}
                    label="Display"
                    value={`${window.screen.width} × ${window.screen.height}`}
                    detail={`Screen resolution · ${window.devicePixelRatio}× device scale`}
                  />
                  <DeviceSpecCard
                    icon={Monitor}
                    label="Windows"
                    value={deviceSpecs?.windowsEdition || (loading ? 'Reading device…' : 'Unavailable')}
                    detail={[deviceSpecs?.windowsVersion ? `Version ${deviceSpecs.windowsVersion}` : null, deviceSpecs?.windowsBuild ? `Build ${deviceSpecs.windowsBuild}` : null, deviceSpecs?.architecture].filter(Boolean).join(' · ') || 'Windows version details'}
                  />
                </div>
              </>
            )}
            {error && (
              <div className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>
            )}
            {!embedded && (
              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/45">Live Windows controls are available in the Windows desktop kiosk.</div>
            )}
          </div>

          <div className="px-8 py-5 border-t border-white/8 flex items-center justify-between gap-3 shrink-0">
            <p className="text-white/25 text-xs">Windows applies changes immediately.</p>
            <button onClick={onClose} className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-all">
              Done
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}

function DeviceSpecCard({ icon: Icon, label, value, detail }: { icon: typeof Cpu; label: string; value: string; detail: string }) {
  return (
    <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[.04] p-5">
      <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-white/40">
        <Icon className="h-4 w-4 text-purple-300/80" />
        <span>{label}</span>
      </div>
      <p className="break-words text-sm font-semibold leading-5 text-white/90">{value}</p>
      <p className="mt-2 break-words text-xs leading-5 text-white/40">{detail}</p>
    </div>
  );
}

function WindowsSettingButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="w-full flex items-center justify-between bg-white/5 rounded-2xl px-5 py-4 border border-white/8 text-left text-white/80 text-sm transition hover:bg-white/10 hover:border-purple-500/30">
      <span>{label}</span>
      <ExternalLink className="w-4 h-4 text-white/35" />
    </button>
  );
}

type BrowseCard = {
  id?: string;
  title: string;
  eyebrow: string;
  description: string;
  filter: string;
  tone: string;
  imageUrl?: string;
  game?: string;
  tags?: string[];
  meta?: string;
  cta?: string;
  redirectUrl?: string;
};

function tournamentDateMeta(value: string | null | undefined): string {
  if (!value) return 'Date TBC';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date TBC';
  return date.toLocaleDateString(undefined, { month: 'short', day: '2-digit' });
}

function mapTournamentAd(ad: TournamentApiAd): BrowseCard {
  const detailTags = (ad.tags ?? []).filter(Boolean);
  const fallbackTags = [ad.format, ad.maxTeams ? `${ad.maxTeams} teams` : '', ad.entryFee || 'Free entry'].filter((tag): tag is string => Boolean(tag));
  const prize = ad.prizePool || ad.price || 'Prize TBC';
  return {
    id: ad.id,
    title: ad.title,
    eyebrow: `${ad.status || ad.eyebrow || 'Open'}${prize ? ` · ${prize}` : ''}`,
    description: ad.desc,
    filter: (ad.status || '').toLowerCase().includes('open') ? 'Open' : (ad.status || '').toLowerCase().includes('upcoming') ? 'Upcoming' : 'Featured',
    tone: '',
    imageUrl: ad.imageUrl,
    game: ad.game || ad.brand || 'Tournament',
    tags: detailTags.length ? detailTags : fallbackTags,
    meta: `${tournamentDateMeta(ad.eventAt)}${ad.format ? ` · ${ad.format}` : ''}`,
    cta: ad.cta || 'View event',
    redirectUrl: ad.redirectUrl,
  };
}

function DemoQrPattern({ seed }: { seed: string }) {
  const size = 29;
  const hash = [...seed].reduce((value, character) => (value * 31 + character.charCodeAt(0)) >>> 0, 7);
  const finder = (x: number, y: number, left: number, top: number) => {
    const dx = x - left;
    const dy = y - top;
    if (dx < 0 || dx > 6 || dy < 0 || dy > 6) return null;
    return dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
  };
  const cells = Array.from({ length: size * size }, (_, index) => {
    const x = index % size;
    const y = Math.floor(index / size);
    const fixed = finder(x, y, 0, 0) ?? finder(x, y, size - 7, 0) ?? finder(x, y, 0, size - 7);
    if (fixed !== null) return fixed;
    if (x === 6 || y === 6) return (x + y) % 2 === 0;
    const value = (hash ^ Math.imul(index + 11, 0x45d9f3b)) >>> 0;
    return ((value ^ (value >>> 16)) & 3) !== 0;
  });
  return (
    <svg className="tournament-card__demo-qr" viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Decorative demo QR pattern; not scannable">
      <rect width={size} height={size} fill="white" />
      {cells.map((dark, index) => dark && <rect key={index} x={index % size} y={Math.floor(index / size)} width="1" height="1" fill="#061014" />)}
    </svg>
  );
}

function TournamentCard({ card, onJoin, variant = 'tournament' }: { card: BrowseCard; onJoin: () => void; variant?: 'tournament' | 'news' }) {
  const isNews = variant === 'news';
  const [showQr, setShowQr] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const shareUrl = typeof window === 'undefined' ? '' : `${window.location.origin}${window.location.pathname}?event=${encodeURIComponent(card.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))}`;
  return (
    <article className={`tournament-card group ${isNews ? 'news-card' : ''} ${showQr ? 'is-flipped' : ''}`}>
      {!isNews && <div className="tournament-card__controls">
        <button type="button" className="tournament-card__icon-button" aria-label={showQr ? 'Show tournament image' : 'Show QR code'} title={showQr ? 'Back to event' : 'Scan event link'} onClick={() => { setShowQr((value) => !value); setShowInfo(false); }}>{showQr ? <ArrowLeft size={15} /> : <QrCode size={15} />}</button>
        <button type="button" className="tournament-card__icon-button" aria-label={showInfo ? 'Hide tournament information' : 'Show tournament information'} title={showInfo ? 'Hide information' : 'Show information'} onClick={() => { setShowInfo((value) => !value); setShowQr(false); }}><Info size={15} /></button>
      </div>}
      <div className="tournament-card__inner">
        <div className="tournament-card__face tournament-card__front">
        <div className="tournament-card__media">
          {card.imageUrl && <img src={card.imageUrl} alt={`${card.title} artwork`} />}
          <div className="tournament-card__media-scrim" />
          <div className="tournament-card__status-row">
            <span className="tournament-card__status">{card.eyebrow}</span>
            <span className="tournament-card__game">{card.game}</span>
          </div>
          <div className="tournament-card__media-copy">
            <span>{isNews ? 'Airavoto news' : 'Airavoto esports'}</span>
            <span>{isNews ? 'NEWS FEED' : 'LIVE EVENT'}</span>
          </div>
        </div>

        <div className="tournament-card__content">
          <p className="tournament-card__kicker">{isNews ? 'Game intelligence' : 'Tournament'}</p>
          <h3 className="tournament-card__title">{card.title}</h3>
          {showInfo && <div className="tournament-card__info-panel"><p>{card.description}</p><div>{(card.tags ?? []).slice(0, 3).join(' · ') || card.meta}</div></div>}

          <button type="button" onClick={onJoin} className="tournament-card__button">
            <span>{card.cta ?? 'View event'}</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
        </div>
        {!isNews && <div className="tournament-card__face tournament-card__back" aria-hidden={!showQr}>
          <div className="tournament-card__back-grid" />
          <div className="tournament-card__back-kicker"><QrCode size={14} /> EVENT ACCESS LINK</div>
          <h3 className="tournament-card__back-title">{card.title}</h3>
          <div className="tournament-card__qr-frame">
            <DemoQrPattern seed={card.title} />
            <span className="tournament-card__qr-corner tournament-card__qr-corner--tl" />
            <span className="tournament-card__qr-corner tournament-card__qr-corner--tr" />
            <span className="tournament-card__qr-corner tournament-card__qr-corner--bl" />
            <span className="tournament-card__qr-scanline" />
          </div>
          <p className="tournament-card__back-copy">DEMO QR · NOT SCANNABLE</p>
          <p className="tournament-card__back-url">{shareUrl}</p>
        </div>}
      </div>
    </article>
  );
}

type BrowseOverlay = 'tournament' | 'news' | 'update-logs';

function BrowseOverlayModal({ mode, onClose, tournamentCards, tournamentLoading, tournamentError, onTournamentJoin }: { mode: BrowseOverlay; onClose: () => void; tournamentCards: BrowseCard[]; tournamentLoading: boolean; tournamentError: string | null; onTournamentJoin: (card: BrowseCard) => void }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [autoUpdate, setAutoUpdate] = useState(true);
  const isTournament = mode === 'tournament';
  const isNews = mode === 'news';
  const isUpdateLogs = mode === 'update-logs';
  const filters = isTournament
    ? ['All', 'Featured', 'Upcoming', 'Open']
    : isNews
      ? ['All', 'Featured', 'Updates', 'Community']
      : ['All', 'Launcher', 'Ads', 'Stability'];
  const sampleTournamentCards: BrowseCard[] = isTournament
    ? [
        {
          title: 'Neon Rivals: Apex Cup',
          eyebrow: 'Live · 20K prize',
          description: 'Squad up for a fast three-round gauntlet and climb the Airavoto leaderboard before the final ring closes.',
          filter: 'Featured',
          tone: '',
          imageUrl: DEMO_TOURNAMENT_IMAGE,
          game: 'Apex Legends',
          tags: ['Squads', '20K credits', 'Open entry'],
          meta: 'Starts in 01:24:18',
          cta: 'Enter cup',
        },
        {
          title: 'Valorant Afterglow',
          eyebrow: 'Upcoming · 5v5',
          description: 'A precision night bracket for tactical teams. Lock in your roster, then fight through the neon-lit qualifiers.',
          filter: 'Upcoming',
          tone: '',
          imageUrl: DEMO_TOURNAMENT_IMAGE,
          game: 'Valorant',
          tags: ['5v5 teams', 'Ranked rules', 'Tomorrow'],
          meta: 'Registration opens 18:00',
          cta: 'View bracket',
        },
        {
          title: 'Night City Showdown',
          eyebrow: 'Open · Solo run',
          description: 'Bring your sharpest build to a community speedrun challenge with weekly featured clips and rotating modifiers.',
          filter: 'Open',
          tone: '',
          imageUrl: DEMO_TOURNAMENT_IMAGE,
          game: 'Cyberpunk 2077',
          tags: ['Solo', 'Weekly event', 'No fee'],
          meta: 'Ends in 3 days',
          cta: 'See details',
        },
        {
          title: 'Free Fire Vyas Arena',
          eyebrow: 'Featured · ₹2,000 prize',
          description: 'Battle royale tournament with free entry and limited slots.',
          filter: 'Featured',
          tone: '',
          imageUrl: DEMO_TOURNAMENT_IMAGE,
          game: 'Free Fire',
          tags: ['Battle royale', '144 slots', 'Free entry'],
          meta: 'Tournament soon',
          cta: 'View tournament',
        },
      ]
    : isNews
      ? [
        {
          title: 'Apex Season: Aftershock',
          eyebrow: 'Featured · 6 min read',
          description: 'The latest legend balance pass reshapes the final ring meta. Here are the loadouts and rotations competitive squads are testing first.',
          filter: 'Featured',
          tone: '',
          imageUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/library_hero.jpg',
          game: 'Apex Legends',
          tags: ['Patch notes', 'Meta watch', 'Battle royale'],
          meta: 'Today · 10:42',
          cta: 'Read more',
        },
        {
          title: 'Valorant: New Agent Signals',
          eyebrow: 'Updates · 4 min read',
          description: 'A wave of teaser fragments points to the next protocol update. We break down the clues, map changes, and what it means for ranked play.',
          filter: 'Updates',
          tone: '',
          imageUrl: 'https://images.igdb.com/igdb/image/upload/t_1080p/ar5iqo.jpg',
          game: 'Valorant',
          tags: ['Agents', 'Ranked', 'Patch preview'],
          meta: 'Yesterday · 18:06',
          cta: 'Read more',
        },
        {
          title: 'Night City Build Lab',
          eyebrow: 'Community · 8 min read',
          description: 'Players are turning the newest cyberware combos into stylish high-mobility builds. Three community loadouts worth trying this week.',
          filter: 'Community',
          tone: '',
          imageUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/library_hero.jpg',
          game: 'Cyberpunk 2077',
          tags: ['Build guide', 'Cyberware', 'Community'],
          meta: 'Nov 18 · 14:20',
          cta: 'Read more',
        },
      ]
      : [
        { title: 'Launcher controls refreshed', eyebrow: 'NOV 19, 2026 · SAMPLE', description: 'Sidebar navigation and the multitasking switcher received a visual polish pass.', filter: 'Launcher', tone: 'from-violet-500/40 via-fuchsia-500/20 to-slate-950' },
        { title: 'Sponsor placements updated', eyebrow: 'NOV 18, 2026 · SAMPLE', description: 'Swiggy and GTA 6 campaign cards rotate together in the portrait ad carousel.', filter: 'Ads', tone: 'from-amber-300/30 via-orange-500/15 to-slate-950' },
        { title: 'Landscape promo added', eyebrow: 'NOV 18, 2026 · SAMPLE', description: 'Added a separate featured campaign image in 1080 × 566 format.', filter: 'Ads', tone: 'from-pink-400/30 via-purple-500/15 to-slate-950' },
        { title: 'Session stability improvements', eyebrow: 'NOV 17, 2026 · SAMPLE', description: 'Improved app launch feedback and kiosk session status handling.', filter: 'Stability', tone: 'from-cyan-400/30 via-blue-500/15 to-slate-950' },
      ];
  const usingTournamentDemo = isTournament && tournamentCards.length === 0;
  const cards: BrowseCard[] = isTournament ? (usingTournamentDemo ? sampleTournamentCards : tournamentCards) : sampleTournamentCards;
  const visibleCards = activeFilter === 'All' ? cards : cards.filter((card) => card.filter === activeFilter);
  const downloadDemoLog = () => {
    const contents = [
      'AIRAVOTO LAUNCHER — DEMO UPDATE LOG',
      'SAMPLE DATA ONLY — NOT A LIVE DEVICE OR SERVER LOG',
      `Generated: ${new Date().toISOString()}`,
      '',
      ...cards.filter((card) => !isTournament).map((card) => `[${card.eyebrow.replace(' · SAMPLE', '')}] ${card.title}\n${card.description}`),
      '',
      'End of sample log.',
    ].join('\r\n');
    const file = new Blob([contents], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'airavoto-demo-update-log.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <motion.div
      className="absolute inset-0 z-[80] flex items-center justify-center bg-black/65 p-8 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <motion.section
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${mode}-browse-title`}
        className="flex h-full w-full max-w-[1180px] flex-col overflow-hidden rounded-[30px] border border-white/15 bg-[#0d1019]/95 shadow-[0_35px_120px_rgba(0,0,0,.75)]"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <header className="flex items-start justify-between gap-6 border-b border-white/10 px-8 pb-6 pt-7">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.25em] text-violet-200/70">
              {isTournament ? <Trophy size={14} /> : isNews ? <Newspaper size={14} /> : <Download size={14} />}
              {isTournament ? 'Airavoto browse' : isNews ? 'Airavoto newsroom' : 'Airavoto updates'}
            </div>
            <h2 id={`${mode}-browse-title`} className="font-display text-3xl font-bold uppercase tracking-wide text-white">
              {isTournament ? 'Tournament' : isNews ? 'Game News' : 'Update Logs'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/50">
              {isTournament ? 'Browse live tournament spaces published by the Airavoto tournament studio.' : isNews ? 'Fake game-news highlights and community stories for this launcher preview.' : 'Sample launcher updates and a downloadable demo log. Entries are illustrative, not live telemetry.'}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label={`Close ${mode} browse overlay`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[.05] text-white/65 transition hover:bg-white/10 hover:text-white">
            <X size={18} />
          </button>
        </header>

        <div className="flex flex-wrap items-center gap-2 border-b border-white/[.07] px-8 py-4">
          {filters.map((filter) => (
            <button key={filter} type="button" onClick={() => setActiveFilter(filter)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${activeFilter === filter ? 'border-violet-300/50 bg-violet-400/20 text-violet-100 shadow-[0_0_18px_rgba(139,92,246,.16)]' : 'border-white/10 bg-white/[.035] text-white/50 hover:bg-white/[.08] hover:text-white'}`}>
              {filter}
            </button>
          ))}
          <span className={`${isUpdateLogs ? '' : 'ml-auto'} text-[10px] uppercase tracking-[.18em] text-white/30`}>{isUpdateLogs ? 'Default fake data · sample only' : isNews ? 'Fake newsroom · sample only' : usingTournamentDemo ? 'Demo tournaments · waiting for live feed' : 'Live tournament feed'}</span>
          {isUpdateLogs && (
            <button
              type="button"
              role="switch"
              aria-checked={autoUpdate}
              onClick={() => setAutoUpdate((enabled) => !enabled)}
              className="update-auto-toggle ml-auto inline-flex items-center gap-3"
            >
              <span>Auto update</span>
              <span className={`update-auto-toggle__track ${autoUpdate ? 'is-on' : ''}`}>
                <span className="update-auto-toggle__thumb" />
              </span>
              <strong>{autoUpdate ? 'ON' : 'OFF'}</strong>
            </button>
          )}
          {isUpdateLogs && <button type="button" onClick={downloadDemoLog} className="ml-auto inline-flex items-center gap-2 rounded-xl border border-violet-300/25 bg-violet-400/10 px-4 py-2.5 text-xs font-semibold text-violet-100 transition hover:border-violet-200/50 hover:bg-violet-400/20"><Download size={14} />Download Demo Log</button>}
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          {isTournament && (
            <div className="tournament-ad-zone mb-8">
              <AdCarousel slides={TOURNAMENT_LANDSCAPE_ADS} variant="landscape" label="Tournament sponsored landscape ads" />
              <AdCarousel slides={TOURNAMENT_PORTRAIT_ADS} variant="portrait" label="Tournament sponsored portrait ads" />
            </div>
          )}
          {isTournament && tournamentLoading && <div className="mb-6 rounded-2xl border border-cyan-300/15 bg-cyan-300/[.04] px-5 py-4 text-sm text-cyan-100/70">Syncing tournament cards from Airavoto Dynamic…</div>}
          {isTournament && tournamentError && <div className="mb-6 rounded-2xl border border-amber-300/20 bg-amber-300/[.05] px-5 py-4 text-sm text-amber-100/75">Live tournament feed unavailable. Showing the built-in preview cards until the API reconnects.</div>}
          {isUpdateLogs ? (
            <div className="update-timeline">
              <div className="update-timeline__legend">
                <span className="update-timeline__legend-live"><span />Live system feed</span>
                <span>{visibleCards.length} entries · {autoUpdate ? 'syncing automatically' : 'manual refresh'}</span>
              </div>
              <div className="update-timeline__list">
                {visibleCards.map((card, index) => (
                  <article key={card.title} className="update-timeline__item">
                    <div className="update-timeline__marker"><span /></div>
                    <div className="update-timeline__body">
                      <div className="update-timeline__meta">
                        <span>{card.eyebrow}</span>
                        <span>{card.filter}</span>
                      </div>
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                      <div className="update-timeline__system">
                        <span>SYS.LOG_{String(index + 1).padStart(2, '0')}</span>
                        <span>{autoUpdate ? 'AUTO-SYNCED' : 'QUEUED'}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              {!visibleCards.length && <div className="update-timeline__empty">No update signals in this channel.</div>}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {visibleCards.map((card) => (
                  isTournament || isNews ? (
                    <TournamentCard key={card.id ?? card.title} card={card} onJoin={() => isTournament ? onTournamentJoin(card) : onClose} variant={isNews ? 'news' : 'tournament'} />
                  ) : null
                ))}
              </div>
              {!visibleCards.length && <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[.02] text-sm text-white/40">{isTournament ? 'No live tournaments are currently published.' : 'No preview cards in this category.'}</div>}
            </>
          )}
        </div>
      </motion.section>
    </motion.div>
  );
}

function QuickControlsRail({
  embedded,
  systemControls,
  systemControlsError,
  loading,
  activePage,
  onNavigate,
  onOpenBrowse,
  onOpenSettings,
}: {
  embedded: boolean;
  systemControls: SystemControlSnapshot | null;
  systemControlsError: string | null;
  loading: boolean;
  activePage: 'home' | 'games' | 'apps' | 'food';
  onNavigate: (page: 'home' | 'games' | 'apps' | 'food') => void;
  onOpenBrowse: (overlay: BrowseOverlay) => void;
  onOpenSettings: (section: string) => void;
}) {
  const [touchOpen, setTouchOpen] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const volume = systemControls?.audio?.volumePercent ?? 0;
  const [volumeDraft, setVolumeDraft] = useState(volume);
  const wifiLabel = loading ? 'Checking…' : systemControls?.wifiConnected ? 'Connected' : 'Offline';
  const WifiStatusIcon = systemControls?.wifiConnected ? Wifi : WifiOff;
  const VolumeStatusIcon = systemControls?.audio?.muted || volume === 0 ? VolumeX : Volume2;
  useEffect(() => {
    setVolumeDraft(volume);
  }, [volume, systemControlsError]);
  useEffect(() => {
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (railRef.current && !railRef.current.contains(event.target as Node)) setTouchOpen(false);
    };
    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
  }, []);
  const navItem = (label: string, page: 'games' | 'apps' | 'food', icon: React.ElementType) => {
    const Icon = icon;
    const selected = activePage === page;
    return (
      <button
        key={page}
        type="button"
        onClick={() => onNavigate(page)}
        title={label}
        className={`flex h-10 w-full items-center gap-3 overflow-hidden rounded-full px-3 text-left transition-colors ${selected ? 'text-white' : 'text-white/50 hover:text-white hover:bg-white/10'}`}
      >
        <Icon className="h-5 w-5 shrink-0" />
        <span className="max-w-0 truncate text-sm opacity-0 transition-all duration-200 group-hover/quick:max-w-32 group-hover/quick:opacity-100">{label}</span>
      </button>
    );
  };
  const browseItem = (label: string, overlay: BrowseOverlay, icon: React.ElementType) => {
    const Icon = icon;
    return (
      <button
        key={overlay}
        type="button"
        onClick={() => onOpenBrowse(overlay)}
        title={label}
        className="flex h-10 w-full items-center gap-3 overflow-hidden rounded-full px-3 text-left text-white/50 transition-colors hover:bg-white/10 hover:text-white"
      >
        <Icon className="h-5 w-5 shrink-0" />
        <span className="max-w-0 truncate text-sm opacity-0 transition-all duration-200 group-hover/quick:max-w-32 group-hover/quick:opacity-100">{label}</span>
      </button>
    );
  };

  return (
    <div
      ref={railRef}
      onPointerDown={(event) => {
        if (event.pointerType === 'touch' || event.pointerType === 'pen') setTouchOpen(true);
      }}
      className={`group/quick relative shrink-0 rounded-[24px] border border-white/10 bg-black/65 py-3 shadow-xl backdrop-blur-xl transition-[width] duration-200 hover:w-52 hover:overflow-visible ${touchOpen ? 'w-52 overflow-visible' : 'w-12 overflow-hidden'}`}
    >
      <div className="flex flex-col items-start gap-1 px-1">
        {navItem('Food', 'food', UtensilsCrossed)}
        {navItem('Apps', 'apps', AppWindow)}
        {navItem('Games', 'games', Gamepad2)}
        {browseItem('Tournament', 'tournament', Trophy)}
        {browseItem('News', 'news', Newspaper)}
        {browseItem('Update Logs', 'update-logs', Download)}
        <div className="my-2 ml-2 h-px w-6 bg-white/10 transition-all group-hover/quick:w-40" />
        <button
          type="button"
          onClick={() => onOpenSettings('Network')}
          title={`Wi-Fi — ${wifiLabel}`}
          className="flex h-10 w-full items-center gap-3 overflow-hidden rounded-full px-3 text-left text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <WifiStatusIcon className={`h-5 w-5 shrink-0 ${systemControls?.wifiConnected ? 'text-emerald-300' : 'text-white/45'}`} />
          <span className="max-w-0 flex-1 truncate text-sm opacity-0 transition-all duration-200 group-hover/quick:max-w-28 group-hover/quick:opacity-100">Wi-Fi</span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-[10px] text-emerald-200/80 opacity-0 transition-all duration-200 group-hover/quick:max-w-20 group-hover/quick:opacity-100">{wifiLabel}</span>
        </button>
        <div className="w-full">
          <button
            type="button"
            onClick={() => onOpenSettings('Audio')}
            title={`Volume — ${systemControls?.audio?.volumePercent ?? 'unavailable'}%`}
            className="flex h-10 w-full items-center gap-3 overflow-hidden rounded-full px-3 text-left text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <VolumeStatusIcon className={`h-5 w-5 shrink-0 ${systemControls?.audio?.muted || volume === 0 ? 'text-amber-200' : 'text-emerald-300'}`} />
            <span className="max-w-0 flex-1 truncate text-sm opacity-0 transition-all duration-200 group-hover/quick:max-w-28 group-hover/quick:opacity-100">Volume</span>
            <span className="max-w-0 overflow-hidden whitespace-nowrap text-[10px] tabular-nums text-white/50 opacity-0 transition-all duration-200 group-hover/quick:max-w-10 group-hover/quick:opacity-100">{systemControls?.audio?.volumePercent ?? '—'}%</span>
          </button>
          <div className="flex max-h-0 items-center gap-2 overflow-hidden px-3 opacity-0 transition-all duration-200 group-hover/quick:max-h-9 group-hover/quick:opacity-100">
            <button
              type="button"
              disabled={!embedded || !systemControls?.audio?.available}
              title={systemControls?.audio?.muted ? 'Unmute' : 'Mute'}
              aria-label={systemControls?.audio?.muted ? 'Unmute Windows audio' : 'Mute Windows audio'}
              onClick={() => postToNativeHost('set-master-mute', { muted: !systemControls?.audio?.muted })}
              className="shrink-0 text-white/55 transition hover:text-white disabled:opacity-30"
            >
              {systemControls?.audio?.muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={volumeDraft}
              disabled={!embedded || !systemControls?.audio?.available}
              aria-label="Windows volume"
              onChange={(event) => {
                const percent = Number(event.target.value);
                setVolumeDraft(percent);
                postToNativeHost('set-master-volume', { percent });
              }}
              className="min-w-0 flex-1 accent-purple-400 disabled:opacity-30"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function SystemInfoRow({ icon: Icon, label, value, detail, status = null }: { icon: React.ElementType; label: string; value: string; detail: string; status?: boolean | null }) {
  const stateTone = status === true ? 'bg-emerald-500/15 text-emerald-200' : status === false ? 'bg-white/5 text-white/40' : 'bg-purple-500/15 text-purple-300';
  return (
    <div className="flex items-center gap-4 bg-white/5 rounded-2xl px-5 py-4 border border-white/8">
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stateTone}`}><Icon className="h-5 w-5" /></div>
      <div className="min-w-0 flex-1"><p className="text-white/80 text-sm font-medium">{label}</p><p className="mt-0.5 truncate text-xs text-white/35">{detail}</p></div>
      <span className="shrink-0 text-sm text-white/60">{value}</span>
    </div>
  );
}

function formatSystemBytes(bytes: number) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 GB';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit += 1; }
  return `${value.toFixed(unit >= 3 ? 1 : 0)} ${units[unit]}`;
}

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between bg-white/5 rounded-2xl px-5 py-4 border border-white/8">
      <span className="text-white/80 text-sm">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-white/50 text-sm">{value}</span>
        <ChevronRight className="w-4 h-4 text-white/30" />
      </div>
    </div>
  );
}

function SettingToggle({ label, sub, checked, onToggle }: { label: string; sub: string; checked: boolean; onToggle?: () => void }) {
  return (
    <div className="flex items-center justify-between bg-white/5 rounded-2xl px-5 py-4 border border-white/8">
      <div>
        <p className="text-white/80 text-sm font-medium">{label}</p>
        <p className="text-white/35 text-xs mt-0.5">{sub}</p>
      </div>
      <button
        onClick={onToggle}
        className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ${checked ? 'bg-purple-600' : 'bg-white/15'}`}
      >
        <motion.div
          animate={{ x: checked ? 20 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-md"
        />
      </button>
    </div>
  );
}

// --- GAME BACKGROUND (art-first video transition) ---
// Keep the hero artwork visible until it has loaded and the video is ready.
// Reveal the video only after the artwork has been on screen for at least 10 seconds.
type GameBackgroundGame = {
  id: number; title: string; badge: string; description: string; coverUrl: string; heroUrl: string; logoUrl: string;
  videoUrl: string; youtubeVideoId?: string; youtubeTitle?: string; tags: string[]; publisher: string; rating: number;
  fallbackHeroUrl?: string; fallbackCoverUrl?: string;
};

const lowPowerDevice = typeof navigator !== 'undefined' && (
  (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2)
  || ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? Infinity) <= 2
  || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
);

function GameBackground({ game, videosEnabled, artworkEnabled }: { game: GameBackgroundGame; videosEnabled: boolean; artworkEnabled: boolean }) {
  const preferredBackground = game.heroUrl || game.fallbackHeroUrl || game.coverUrl || game.fallbackCoverUrl || '';
  const [thumbnailVisible, setThumbnailVisible] = useState(true);
  const [artworkReady, setArtworkReady] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [backgroundSrc, setBackgroundSrc] = useState(preferredBackground);
  const [backgroundFailed, setBackgroundFailed] = useState(false);
  const timerRef = React.useRef<number | null>(null);
  const artworkLoadedAtRef = React.useRef<number | null>(null);
  const videoReadyRef = React.useRef(false);
  const lastPreferredBackgroundRef = React.useRef(preferredBackground);
  const attemptedBackgroundUrlsRef = React.useRef(new Set(preferredBackground ? [preferredBackground] : []));
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const retryTimerRef = React.useRef<number | null>(null);
  const retryCountRef = React.useRef(0);
  const [videoStatus, setVideoStatus] = useState<'loading' | 'offline' | 'failed' | 'playing'>('loading');
  const [retryKey, setRetryKey] = useState(0);
  const [useYoutubeFallback, setUseYoutubeFallback] = useState(false);
  const isHlsVideo = /\.m3u8(?:[?#]|$)/i.test(game.videoUrl);
  const youtubeEmbedUrl = videosEnabled && !lowPowerDevice && game.youtubeVideoId && (!game.videoUrl || useYoutubeFallback) ? 'https://www.youtube-nocookie.com/embed/' + game.youtubeVideoId + '?autoplay=1&mute=1&controls=0&loop=1&playlist=' + game.youtubeVideoId + '&playsinline=1&rel=0' : null;

  const scheduleArtworkFade = () => {
    const artworkLoadedAt = artworkLoadedAtRef.current;
    if (!videoReadyRef.current || artworkLoadedAt === null) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    const delay = Math.max(0, 10_000 - (Date.now() - artworkLoadedAt));
    timerRef.current = window.setTimeout(() => {
      if (videoReadyRef.current && artworkLoadedAtRef.current === artworkLoadedAt) setThumbnailVisible(false);
    }, delay);
  };

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    if (videosEnabled) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    videoReadyRef.current = false;
    setVideoReady(false);
    setThumbnailVisible(true);
  }, [videosEnabled]);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    videoReadyRef.current = false;
    setVideoReady(false);
    setThumbnailVisible(true);
    retryCountRef.current = 0;
    setVideoStatus(navigator.onLine ? 'loading' : 'offline');
    setUseYoutubeFallback(false);
  }, [game.id, game.videoUrl, game.youtubeVideoId]);

  useEffect(() => {
    if (!youtubeEmbedUrl) return;
    videoReadyRef.current = false;
    setVideoReady(false);
    setVideoStatus(navigator.onLine ? 'loading' : 'offline');
  }, [youtubeEmbedUrl]);

  // SteamGridDB hero results may arrive after the static fallback. Switch to the
  // preferred image, then start a fresh 10-second artwork window after load.
  useEffect(() => {
    if (preferredBackground === lastPreferredBackgroundRef.current) return;
    lastPreferredBackgroundRef.current = preferredBackground;
    if (!preferredBackground) return;
    attemptedBackgroundUrlsRef.current = new Set([preferredBackground]);
    if (timerRef.current) clearTimeout(timerRef.current);
    artworkLoadedAtRef.current = null;
    setThumbnailVisible(true);
    setArtworkReady(false);
    setBackgroundFailed(false);
    setBackgroundSrc(preferredBackground);
  }, [preferredBackground]);

  const handleArtworkLoad = () => {
    setArtworkReady(true);
    if (artworkLoadedAtRef.current === null) artworkLoadedAtRef.current = Date.now();
    scheduleArtworkFade();
  };

  const handleVideoCanPlay = () => {
    const video = videoRef.current;
    if (video?.paused) void video.play().catch(() => {});
  };

  const handleVideoPlaying = () => {
    videoReadyRef.current = true;
    setVideoReady(true);
    setVideoStatus('playing');
    retryCountRef.current = 0;
    scheduleArtworkFade();
  };

  const handleVideoError = () => {
    videoReadyRef.current = false;
    setVideoReady(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    setThumbnailVisible(true);
    if (!navigator.onLine) {
      setVideoStatus('offline');
      return;
    }
    if (retryCountRef.current < 3) {
      const delay = [1200, 3000, 7000][retryCountRef.current++];
      setVideoStatus('loading');
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
      retryTimerRef.current = window.setTimeout(() => setRetryKey((value) => value + 1), delay);
    } else {
      if (game.youtubeVideoId && !useYoutubeFallback) {
        setUseYoutubeFallback(true);
        setVideoStatus('loading');
      } else setVideoStatus('failed');
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!videosEnabled || !video || !game.videoUrl || youtubeEmbedUrl) return;
    let hls: Hls | null = null;
    let disposed = false;
    const start = () => {
      if (disposed) return;
      if (!navigator.onLine) { setVideoStatus('offline'); return; }
      setVideoStatus('loading');
      if (isHlsVideo && Hls.isSupported()) {
        hls = new Hls({ capLevelToPlayerSize: true, maxBufferLength: 12, maxMaxBufferLength: 20 });
        hls.on(Hls.Events.MEDIA_ATTACHED, () => hls?.loadSource(game.videoUrl));
        hls.on(Hls.Events.MANIFEST_PARSED, handleVideoCanPlay);
        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (!data.fatal) return;
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR && retryCountRef.current < 2) {
            retryCountRef.current += 1;
            hls?.startLoad();
          } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR && retryCountRef.current < 2) {
            retryCountRef.current += 1;
            hls?.recoverMediaError();
          } else handleVideoError();
        });
        hls.attachMedia(video);
      } else if (isHlsVideo && !video.canPlayType('application/vnd.apple.mpegurl')) {
        handleVideoError();
      } else {
        video.src = game.videoUrl;
        video.load();
        void video.play().catch(() => {});
      }
    };
    const resume = () => { retryCountRef.current = 0; setRetryKey((value) => value + 1); };
    const offline = () => { setVideoStatus('offline'); video.pause(); };
    window.addEventListener('online', resume);
    window.addEventListener('offline', offline);
    start();
    return () => {
      disposed = true;
      window.removeEventListener('online', resume);
      window.removeEventListener('offline', offline);
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
      if (hls) hls.destroy();
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, [game.videoUrl, isHlsVideo, videosEnabled, youtubeEmbedUrl, retryKey]);

  const handleArtworkError = () => {
    const fallbacks = [game.fallbackHeroUrl, game.coverUrl, game.fallbackCoverUrl];
    const next = fallbacks.find((url): url is string => typeof url === 'string' && url !== backgroundSrc && !attemptedBackgroundUrlsRef.current.has(url));
    if (next) {
      attemptedBackgroundUrlsRef.current.add(next);
      if (timerRef.current) clearTimeout(timerRef.current);
      artworkLoadedAtRef.current = null;
      setArtworkReady(false);
      setBackgroundSrc(next);
    } else {
      setArtworkReady(false);
      setBackgroundFailed(true);
    }
  };

  return (
    <div className="absolute inset-0 h-full w-full bg-[#0d0f14]">
      {youtubeEmbedUrl && (
        <iframe
          key={`${game.youtubeVideoId}:${retryKey}`}
          src={youtubeEmbedUrl}
          title={game.title + ' trailer'}
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          style={{ position: 'absolute', top: '50%', left: '50%', width: '177.78vh', height: '100vh', minWidth: '100%', minHeight: '100%', transform: 'translate(-50%, -50%)', border: 0 }}
          onLoad={() => {
            if (!navigator.onLine) { setVideoStatus('offline'); return; }
            videoReadyRef.current = true;
            setVideoReady(true);
            setVideoStatus('playing');
            scheduleArtworkFade();
          }}
          onError={() => { videoReadyRef.current = false; setVideoReady(false); setVideoStatus(navigator.onLine ? 'failed' : 'offline'); }}
        />
      )}
      {videosEnabled && !lowPowerDevice && game.videoUrl && !youtubeEmbedUrl && (
        <video
          key={game.videoUrl}
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            minWidth: '100%',
            minHeight: '100%',
            width: 'auto',
            height: 'auto',
            transform: 'translate(-50%, -50%)',
            opacity: artworkReady && videoReady ? 1 : 0,
            transition: 'opacity 300ms ease',
          }}
          onLoadedData={handleVideoCanPlay}
          onCanPlay={handleVideoCanPlay}
          onPlaying={handleVideoPlaying}
          onError={handleVideoError}
        />
      )}
      {videosEnabled && !lowPowerDevice && (game.videoUrl || game.youtubeVideoId) && videoStatus !== 'playing' && (
        <div className="absolute right-6 top-6 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-black/55 px-3 py-2 text-xs text-white/75 backdrop-blur-md" role="status" aria-live="polite">
          <span>{videoStatus === 'loading' ? 'Loading game preview…' : videoStatus === 'offline' ? 'Video will resume when online' : 'Preview unavailable · artwork remains active'}</span>
          {videoStatus === 'failed' && <button type="button" onClick={() => { retryCountRef.current = 0; setVideoStatus('loading'); setRetryKey((value) => value + 1); }} className="font-semibold text-white underline underline-offset-2">Retry</button>}
        </div>
      )}
      {artworkEnabled && !backgroundFailed ? (
        <motion.img
          src={backgroundSrc}
          alt={game.title}
          className="absolute inset-0 h-full w-full object-cover object-top"
          initial={{ opacity: 1 }}
          animate={{ opacity: thumbnailVisible ? 1 : 0 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          onLoad={handleArtworkLoad}
          onError={handleArtworkError}
        />
      ) : (!videosEnabled || lowPowerDevice || (!game.videoUrl && !game.youtubeVideoId)) ? (
        <div
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_60%_35%,rgba(104,73,220,.35),transparent_42%),linear-gradient(135deg,#11121b,#05060a)]"
          aria-label={`${game.title} artwork unavailable`}
        >
          <span className="text-[clamp(3rem,9vw,9rem)] font-black uppercase tracking-tight text-white/10">{game.title}</span>
        </div>
      ) : null}
    </div>
  );
}
// --- APP SHELL ---
type NativeShortcut = { name: string; appId: string; iconDataUrl: string; windowId?: number; previewDataUrl?: string };
type ChromeDownloadItem = { id: string; fileName: string; category: 'Images' | 'Videos' | 'Apps & games' | 'Other'; mimeType: string; receivedBytes: number; totalBytes: number; startedAt: string; state: string; profile: string };
type DownloadFilter = 'All' | ChromeDownloadItem['category'];
type NativeHostMessage = { source?: string; type?: string; apps?: unknown; appName?: string; appId?: string; maximizeGame?: boolean; windowId?: number; previewDataUrl?: string; error?: string; seconds?: number; checked?: number; total?: number; ok?: boolean; desktop?: boolean; systemControls?: unknown; audio?: unknown; downloads?: unknown };

const DOWNLOAD_FILTERS: DownloadFilter[] = ['All', 'Images', 'Videos', 'Apps & games', 'Other'];

function isChromeDownloadItem(value: unknown): value is ChromeDownloadItem {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === 'string' && typeof item.fileName === 'string' && typeof item.category === 'string'
    && typeof item.mimeType === 'string' && typeof item.receivedBytes === 'number' && typeof item.totalBytes === 'number'
    && typeof item.startedAt === 'string' && typeof item.state === 'string' && typeof item.profile === 'string';
}

function formatDownloadBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const unitIndex = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / (1024 ** unitIndex);
  return `${value >= 10 || unitIndex === 0 ? Math.round(value) : value.toFixed(1)} ${units[unitIndex]}`;
}

function formatDownloadTime(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function LauncherClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-full px-2 py-2 flex flex-col items-center gap-0.5 shadow-xl cursor-default">
      <span className="text-white text-[10px] font-semibold tabular-nums leading-none">
        {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
      </span>
      <span className="text-white/40 text-[9px] leading-none">
        {now.toLocaleDateString([], { month: 'short', day: 'numeric' })}
      </span>
    </div>
  );
}

const RECENT_LAUNCHES_KEY = 'airavoto-recent-launches';
const FAVORITE_GAMES_KEY = 'airavoto-favorite-games-v1';
const MEDIA_PREFERENCES_KEY = 'airavoto-media-preferences-v1';
type MediaPreferences = { videosEnabled: boolean; artworkEnabled: boolean; logosEnabled: boolean };
const DEFAULT_MEDIA_PREFERENCES: MediaPreferences = { videosEnabled: true, artworkEnabled: true, logosEnabled: true };

function readMediaPreferences(): MediaPreferences {
  try {
    const saved = JSON.parse(window.localStorage.getItem(MEDIA_PREFERENCES_KEY) || '{}') as Partial<MediaPreferences>;
    return {
      videosEnabled: typeof saved.videosEnabled === 'boolean' ? saved.videosEnabled : true,
      artworkEnabled: typeof saved.artworkEnabled === 'boolean' ? saved.artworkEnabled : true,
      logosEnabled: typeof saved.logosEnabled === 'boolean' ? saved.logosEnabled : true,
    };
  } catch {
    return { ...DEFAULT_MEDIA_PREFERENCES };
  }
}

function MediaSettingToggle({ label, description, enabled, onChange }: { label: string; description: string; enabled: boolean; onChange: (enabled: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={enabled} onClick={() => onChange(!enabled)} className="flex w-full items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[.04] p-5 text-left transition hover:bg-white/[.08]">
      <span className="min-w-0">
        <span className="block text-sm font-medium text-white">{label}</span>
        <span className="mt-1 block text-xs leading-relaxed text-white/45">{description}</span>
      </span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${enabled ? 'bg-purple-500' : 'bg-white/20'}`}>
        <span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
      </span>
    </button>
  );
}

function readRecentLaunches(): string[] {
  try {
    const saved = JSON.parse(window.localStorage.getItem(RECENT_LAUNCHES_KEY) || '[]');
    return Array.isArray(saved) ? [...new Set(saved.filter((item): item is string => typeof item === 'string'))].slice(0, 24) : [];
  } catch { return []; }
}

function readFavoriteGameIds(): number[] {
  if (typeof window === 'undefined') return [];
  try {
    const saved = JSON.parse(window.localStorage.getItem(FAVORITE_GAMES_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    const validIds = new Set<number>(GAMES.map((game) => game.id));
    return [...new Set(saved.filter((id): id is number => typeof id === 'number' && validIds.has(id)))];
  } catch {
    return [];
  }
}

const GAME_SHORTCUT_ALIASES: Record<string, string[]> = {
  'Grand Theft Auto V': ['gta v', 'gta 5'],
  'Counter-Strike 2': ['cs2', 'counter strike 2'],
};

function findGameShortcut(gameName: string, shortcuts: NativeShortcut[]): NativeShortcut | undefined {
  const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '');
  const names = [gameName, ...(GAME_SHORTCUT_ALIASES[gameName] ?? [])].map(normalize);
  return shortcuts.find((shortcut) => names.includes(normalize(shortcut.name)));
}

type SystemDriveSnapshot = { drive: string; label: string; totalBytes: number; freeBytes: number };
type AudioControlSnapshot = { available: boolean; volumePercent: number | null; muted: boolean };
type GraphicsAdapterSpecification = { name: string; memoryBytes: number | null };
type DeviceSpecifications = {
  processor: string | null;
  cores: number | null;
  logicalProcessors: number | null;
  maxClockMhz: number | null;
  memoryTotalBytes: number | null;
  memoryAvailableBytes: number | null;
  graphicsAdapters: GraphicsAdapterSpecification[];
  windowsEdition: string | null;
  windowsVersion: string | null;
  windowsBuild: string | null;
  architecture: string | null;
};
type SystemControlSnapshot = { audio: AudioControlSnapshot | null; wifiAvailable: boolean; wifiConnected: boolean; wifiName: string | null; internetConnected: boolean; drives: SystemDriveSnapshot[]; deviceSpecs?: DeviceSpecifications | null };

function postToNativeHost(type: string, extra: Record<string, unknown> = {}) {
  if (window.parent !== window) window.parent.postMessage({ source: 'ui45-game-launcher', type, ...extra }, '*');
}

function playLauncherSfx(kind: 'focus' | 'confirm' | 'back' = 'focus') {
  if (typeof window === 'undefined') return;
  const AudioContextCtor = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) return;
  const context = new AudioContextCtor();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;
  const settings = kind === 'confirm'
    ? { start: 440, end: 740, duration: 0.13 }
    : kind === 'back'
      ? { start: 360, end: 220, duration: 0.1 }
      : { start: 520, end: 650, duration: 0.07 };
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(settings.start, now);
  oscillator.frequency.exponentialRampToValueAtTime(settings.end, now + settings.duration);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + settings.duration);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + settings.duration + 0.02);
  oscillator.addEventListener('ended', () => void context.close(), { once: true });
}

function StartupAdsModal({ onClose }: { onClose: () => void }) {
  const [currentAd, setCurrentAd] = useState(0);
  const ad = STARTUP_ADS[currentAd];
  const advanceAd = () => {
    if (currentAd < STARTUP_ADS.length - 1) setCurrentAd((index) => index + 1);
    else onClose();
  };

  if (!ad) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Featured ad ${currentAd + 1} of ${STARTUP_ADS.length}`}
      className="fixed inset-0 z-[250] flex items-center justify-center bg-black/35 p-4 backdrop-blur-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <AnimatePresence mode="wait">
      <motion.img
        key={ad.image}
        src={ad.image}
        alt={ad.title}
        className="max-h-[76vh] w-[min(75vw,960px)] rounded-2xl object-contain shadow-[0_28px_90px_rgba(0,0,0,.75)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />
      </AnimatePresence>
      <button
        type="button"
        onClick={advanceAd}
        aria-label={currentAd < STARTUP_ADS.length - 1 ? 'Next ad' : 'Close ads'}
        title={currentAd < STARTUP_ADS.length - 1 ? 'Next' : 'Close'}
        className="absolute right-5 top-5 grid h-14 w-14 place-items-center rounded-full bg-black/45 text-white/90 transition hover:bg-black/75 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <X size={32} strokeWidth={2.5} />
      </button>
    </motion.div>
  );
}

export default function App() {
  const embedded = new URLSearchParams(window.location.search).get('embedded') === '1';
  const [showStartupAds, setShowStartupAds] = useState(true);
  const dismissStartupAds = () => setShowStartupAds(false);
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('button, [role="button"], a')) playLauncherSfx('focus');
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return (
    <TooltipProvider delayDuration={150}>
      <div className="relative w-screen h-screen overflow-hidden bg-[#0d0f14]">
        <Launcher embedded={embedded && window.parent !== window} />
        {embedded && <button type="button" onClick={() => postToNativeHost('call-staff')} className="fixed left-1/2 top-5 z-[100] -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-black/70 px-4 py-2 text-xs font-semibold tracking-wide text-amber-100 shadow-xl backdrop-blur-xl transition hover:border-amber-200/60 hover:bg-amber-950/70"><BellRing size={14}/>Call staff</button>}
        <AnimatePresence>
          {showStartupAds && <StartupAdsModal onClose={dismissStartupAds} />}
        </AnimatePresence>
      </div>
      <Toaster />
    </TooltipProvider>
  );
}

// --- MAIN LAUNCHER ---
function Launcher({ embedded }: { embedded: boolean }) {
  const [activeGame, setActiveGame] = useState(GAMES[0]);
  const [activeGameAssets, setActiveGameAssets] = useState<SteamGridDbAssets>({});
  const [mediaPreferences, setMediaPreferences] = useState<MediaPreferences>(readMediaPreferences);
  const [favoriteGameIds, setFavoriteGameIds] = useState<number[]>(readFavoriteGameIds);
  const [showFavoriteGames, setShowFavoriteGames] = useState(false);
  const [showAllGameChoices, setShowAllGameChoices] = useState(false);
  const [showDiscover, setShowDiscover] = useState(false);
  const [startPopupOpen, setStartPopupOpen] = useState(false);
  const [browseOverlay, setBrowseOverlay] = useState<BrowseOverlay | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [settingsSection, setSettingsSection] = useState('Display');
  const [activePage, setActivePage] = useState<'home' | 'games' | 'apps' | 'food'>('home');
  const [sidebarTab, setSidebarTab] = useState<'recent' | 'pinned' | 'all' | 'apps'>('recent');
  const [recentLaunches, setRecentLaunches] = useState<string[]>(readRecentLaunches);
  const [taskbarPreview, setTaskbarPreview] = useState<TaskbarPreviewItem | null>(null);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const previewTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressTriggered = useRef(false);
  const handlePlayRef = useRef<((game?: typeof GAMES[number]) => void) | null>(null);
  const [sessionSecsLeft, setSessionSecsLeft] = useState<number | null>(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [showTerminalSwitch, setShowTerminalSwitch] = useState(false);
  const [endingSession, setEndingSession] = useState(false);
  const [endSessionConfirmOpen, setEndSessionConfirmOpen] = useState(false);
  const [nativeApps, setNativeApps] = useState<NativeShortcut[]>([]);
  const [openApps, setOpenApps] = useState<NativeShortcut[]>([]);
  const previewRequests = useRef(new Set<number>());
  const [nativeAppsLoaded, setNativeAppsLoaded] = useState(false);
  const [nativeAppsProgress, setNativeAppsProgress] = useState<{ checked: number; total: number } | null>(null);
  const [nativeAppsError, setNativeAppsError] = useState<string | null>(null);
  const [discoveredGames, setDiscoveredGames] = useState<DiscoveredGame[]>([]);
  const [gameDiscoveryProgress, setGameDiscoveryProgress] = useState({ checked: 0, total: 0 });
  const [desktopLinkHost, setDesktopLinkHost] = useState(false);
  const [systemControls, setSystemControls] = useState<SystemControlSnapshot | null>(null);
  const [systemControlsLoading, setSystemControlsLoading] = useState(false);
  const [systemControlsError, setSystemControlsError] = useState<string | null>(null);
  const systemControlsRequestPending = useRef(false);
  const systemControlsRequestTimeout = useRef<number | null>(null);
  const { toast } = useToast();
  const installedLibraryGames = discoveredGames.map((app, index) => ({
    ...GAMES[0], id: 1000 + index, title: app.name, badge: 'Installed',
    description: 'Ready to launch from this PC.', coverUrl: app.assets.coverUrl || app.assets.artworkUrl || app.iconDataUrl,
    heroUrl: app.assets.heroUrl || app.assets.artworkUrl || app.assets.coverUrl || app.iconDataUrl,
    logoUrl: app.assets.logoUrl || app.iconDataUrl, videoUrl: '', youtubeVideoId: app.assets.youtubeVideoId || undefined, tags: ['Installed'], publisher: 'This PC', rating: 0,
  }));
  // Show the 17 demo titles until at least one real installed game is confirmed.
  // As soon as discovery finds a real game, replace the demo catalog automatically.
  const homeLibraryGames = embedded && installedLibraryGames.length > 0 ? installedLibraryGames : GAMES;
  const favoriteGames = homeLibraryGames.filter((game) => favoriteGameIds.includes(game.id));
  const shortcutGames = favoriteGames.length > 0 ? favoriteGames : homeLibraryGames;
  const favoriteMenuGames = favoriteGames.length > 0 && !showAllGameChoices ? favoriteGames : homeLibraryGames;
  const isFavorited = favoriteGameIds.includes(activeGame.id);

  useEffect(() => {
    if (!embedded || !nativeAppsLoaded) return;
    let active = true;
    setDiscoveredGames([]);
    setGameDiscoveryProgress({ checked: 0, total: nativeApps.length });
    void discoverInstalledGames(nativeApps, (game) => {
      if (active) setDiscoveredGames((current) => current.some((item) => item.appId.toLocaleLowerCase() === game.appId.toLocaleLowerCase() || item.name.trim().toLocaleLowerCase() === game.name.trim().toLocaleLowerCase()) ? current : [...current, game]);
    }, (checked, total) => {
      if (active) setGameDiscoveryProgress({ checked, total });
    }).catch(() => undefined);
    return () => { active = false; };
  }, [embedded, nativeApps, nativeAppsLoaded]);

  useEffect(() => {
    if (!embedded || discoveredGames.length === 0) return;
    const installedGame = discoveredGames[0];
    const existing = GAMES.find((game) => game.title.toLowerCase() === installedGame.name.toLowerCase());
    setActiveGame({
      ...(existing || GAMES[0]), id: existing?.id ?? 1000, title: installedGame.name,
      publisher: existing?.publisher ?? 'Installed on this PC', description: existing?.description ?? 'Ready to launch from this PC.',
      coverUrl: installedGame.assets.coverUrl || installedGame.iconDataUrl,
      heroUrl: installedGame.assets.heroUrl || installedGame.assets.artworkUrl || installedGame.assets.coverUrl || installedGame.iconDataUrl,
      logoUrl: installedGame.assets.logoUrl || installedGame.iconDataUrl,
      videoUrl: existing?.videoUrl ?? '', youtubeVideoId: existing?.youtubeVideoId || installedGame.assets.youtubeVideoId || undefined,
      tags: existing?.tags ?? ['Installed'],
    });
  }, [embedded, discoveredGames]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITE_GAMES_KEY, JSON.stringify(favoriteGameIds));
    } catch {
      // Favorites remain available for this session if local storage is unavailable.
    }
  }, [favoriteGameIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MEDIA_PREFERENCES_KEY, JSON.stringify(mediaPreferences));
    } catch {
      // Preferences remain active for this session when local storage is unavailable.
    }
  }, [mediaPreferences]);

  const requestSystemControls = useCallback(() => {
    if (!embedded || systemControlsRequestPending.current) return;
    systemControlsRequestPending.current = true;
    postToNativeHost('get-system-controls');
    systemControlsRequestTimeout.current = window.setTimeout(() => {
      systemControlsRequestPending.current = false;
      systemControlsRequestTimeout.current = null;
    }, 3000);
  }, [embedded]);
  const sessionParams = new URLSearchParams(window.location.search);
  const sessionPlayer = embedded ? (sessionParams.get('player')?.trim() || 'Walk-in') : USER.name;
  const sessionTerminal = embedded ? (sessionParams.get('terminal')?.trim() || 'PC') : 'PC 1';
  const playerInitials = sessionPlayer.split(/\s+/).map((part) => part[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();

  useEffect(() => {
    const controller = new AbortController();
    let current = true;
    setActiveGameAssets({});
    void getSteamGridDbAssets(activeGame.title, controller.signal)
      .then((assets) => { if (current) setActiveGameAssets(assets); })
      .catch(() => { /* Static game artwork remains the fallback when the API is unavailable. */ });
    const refreshOnOnline = () => {
      void refreshGameAssets(activeGame.title)
        .then((assets) => { if (current) setActiveGameAssets(assets); })
        .catch(() => { /* Keep cached/static assets if the service is still warming up. */ });
    };
    window.addEventListener('online', refreshOnOnline);
    return () => { current = false; controller.abort(); window.removeEventListener('online', refreshOnOnline); };
  }, [activeGame.title]);

  useEffect(() => {
    const handleKeyboard = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;

      if (endSessionConfirmOpen) {
        if (event.key === 'Escape' && !endingSession) {
          event.preventDefault();
          playLauncherSfx('back');
          setEndSessionConfirmOpen(false);
        } else if (event.key === 'Enter' && !endingSession) {
          event.preventDefault();
          playLauncherSfx('confirm');
          setEndingSession(true);
          postToNativeHost('end-session');
        }
        return;
      }

      if (!isTyping && (event.altKey || event.metaKey) && event.key === 'Tab') {
        event.preventDefault();
        previewRequests.current.clear();
        setTaskbarPreview(null);
        setSwitcherOpen(true);
        postToNativeHost('refresh-open-apps');
        return;
      }

      if (!isTyping && event.ctrlKey && event.altKey && !event.shiftKey) {
        const key = event.key.toLowerCase();
        const tabByKey: Record<string, typeof sidebarTab> = { '1': 'recent', '2': 'pinned', '3': 'all', '4': 'apps' };
        if (tabByKey[key]) {
          event.preventDefault();
          setActivePage('home');
          setSidebarTab(tabByKey[key]);
          setTaskbarPreview(null);
          setSwitcherOpen(false);
          return;
        }
        if (key === 'r') {
          event.preventDefault();
          postToNativeHost('refresh-apps');
          toast({ title: 'Refreshing installed apps', description: 'Scanning Windows shortcuts now.' });
          return;
        }
        if (key === 's') {
          event.preventDefault();
          setSettingsSection('Keyboard Shortcuts');
          setShowSettings(true);
          return;
        }
        if (key === 'enter') {
          event.preventDefault();
          handlePlayRef.current?.(activeGame);
          return;
        }
      }

      if (!isTyping && event.ctrlKey && event.shiftKey && !event.altKey) {
        const pageByKey: Record<string, typeof activePage> = { h: 'home', g: 'games', a: 'apps', f: 'food' };
        const page = pageByKey[event.key.toLowerCase()];
        if (page) {
          event.preventDefault();
          setActivePage(page);
          setTaskbarPreview(null);
          return;
        }
      }

      if (event.key === 'Escape' && startPopupOpen) { event.preventDefault(); setStartPopupOpen(false); return; }
      if (event.key === 'Escape' && switcherOpen) {
        event.preventDefault();
        setSwitcherOpen(false);
        return;
      }

      if (event.key === 'Escape' && taskbarPreview) {
        event.preventDefault();
        setTaskbarPreview(null);
        return;
      }

      if (event.key === 'Escape' && profileMenuOpen) {
        event.preventDefault();
        setProfileMenuOpen(false);
        return;
      }

      if (event.key === 'Escape' && browseOverlay) {
        event.preventDefault();
        setBrowseOverlay(null);
        return;
      }

      if (event.key === 'Escape' && showFavoriteGames) {
        event.preventDefault();
        setShowFavoriteGames(false);
        return;
      }

      if (event.key === 'Escape' && showDiscover) {
        event.preventDefault();
        setShowDiscover(false);
        return;
      }

      if (event.key === 'Escape' && showSettings) {
        event.preventDefault();
        setShowSettings(false);
      }
    };

    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, [activeGame, browseOverlay, endSessionConfirmOpen, endingSession, profileMenuOpen, showDiscover, showFavoriteGames, showSettings, startPopupOpen, switcherOpen, taskbarPreview, toast]);

  useEffect(() => {
    if (!embedded) return;
    const receiveHostMessage = (event: MessageEvent<NativeHostMessage>) => {
      if (event.source !== window.parent || event.data?.source !== 'airavoto') return;
      const message = event.data;
      if (message.type === 'open-start-menu') { setStartPopupOpen((open) => !open); return; }
      if (message.type === 'hello') {
        setDesktopLinkHost(message.desktop === true);
        postToNativeHost('ready');
        postToNativeHost('load-apps');
      } else if (message.type === 'desktop-host-state') {
        setDesktopLinkHost(message.desktop === true);
      } else if (message.type === 'session-state' && typeof message.seconds === 'number') {
        setSessionSecsLeft(Math.max(0, Math.floor(message.seconds)));
      } else if (message.type === 'apps-scan-progress' && typeof message.checked === 'number' && typeof message.total === 'number') {
        setNativeAppsProgress({ checked: Math.max(0, message.checked), total: Math.max(0, message.total) });
        setNativeAppsLoaded(false);
        setNativeAppsError(null);
      } else if (message.type === 'installed-apps') {
        const apps = Array.isArray(message.apps)
          ? message.apps.filter((app): app is NativeShortcut => Boolean(app && typeof app === 'object' && 'name' in app && 'appId' in app && 'iconDataUrl' in app && typeof app.name === 'string' && typeof app.appId === 'string' && typeof app.iconDataUrl === 'string' && app.iconDataUrl.startsWith('data:image/png;base64,')))
          : [];
        setNativeApps(apps);
        setNativeAppsLoaded(true);
        setNativeAppsError(typeof message.error === 'string' ? message.error : null);
        if (message.error) toast({ title: 'Windows apps unavailable', description: message.error });
      } else if (message.type === 'open-apps') {
        const apps = Array.isArray(message.apps)
          ? message.apps.filter((app): app is NativeShortcut => Boolean(app && typeof app === 'object' && 'name' in app && 'appId' in app && 'iconDataUrl' in app && 'windowId' in app && typeof app.name === 'string' && typeof app.appId === 'string' && typeof app.iconDataUrl === 'string' && typeof app.windowId === 'number'))
          : [];
        setOpenApps((current) => apps.map((app) => ({
          ...app,
          previewDataUrl: app.previewDataUrl || current.find((openApp) => openApp.windowId === app.windowId)?.previewDataUrl,
        })));
      } else if (message.type === 'window-preview' && typeof message.windowId === 'number') {
        if (typeof message.previewDataUrl !== 'string') return;
        setOpenApps((current) => current.map((app) => app.windowId === message.windowId
          ? { ...app, previewDataUrl: message.previewDataUrl }
          : app));
        setTaskbarPreview((current) => current?.type === 'app' && current.app.windowId === message.windowId
          ? { type: 'app', app: { ...current.app, previewDataUrl: message.previewDataUrl } }
          : current);
      } else if (message.type === 'focus-result' && message.ok === false) {
        toast({ title: 'Could not focus app', description: message.error || 'Windows refused to activate that window.', variant: 'destructive' });
      } else if (message.type === 'external-url-result' && message.ok === false) {
        toast({ title: 'Could not open ad', description: message.error || 'The sponsored link could not be opened.', variant: 'destructive' });
      } else if (message.type === 'system-controls-state') {
        systemControlsRequestPending.current = false;
        if (systemControlsRequestTimeout.current !== null) window.clearTimeout(systemControlsRequestTimeout.current);
        systemControlsRequestTimeout.current = null;
        setSystemControls(message.systemControls && typeof message.systemControls === 'object' ? message.systemControls as SystemControlSnapshot : null);
        setSystemControlsError(message.error || null);
        setSystemControlsLoading(false);
      } else if (message.type === 'audio-state') {
        if (message.audio && typeof message.audio === 'object') {
          const audio = message.audio as AudioControlSnapshot;
          setSystemControls((current) => current ? { ...current, audio } : current);
        }
        setSystemControlsError(null);
      } else if (message.type === 'system-controls-action-error') {
        setSystemControlsError(message.error || 'Could not apply the Windows control.');
        toast({ title: 'Windows control unavailable', description: message.error || 'Could not apply the Windows control.', variant: 'destructive' });
      } else if (message.type === 'launch-result') {
        toast({ title: message.error ? 'App could not be opened' : 'Opening app', description: message.error || `${message.appName || 'App'} launch requested.` });
      } else if (message.type === 'staff-call-result') {
        toast({
          title: message.ok ? 'Staff has been called' : 'Could not call staff',
          description: message.error || (message.ok ? 'Your request was recorded at this kiosk.' : 'Please try again or alert staff directly.'),
          variant: message.ok ? 'default' : 'destructive',
        });
      } else if (message.type === 'end-session-result') {
        setEndingSession(false);
        if (message.ok) {
          setEndSessionConfirmOpen(false);
          setProfileMenuOpen(false);
          toast({ title: 'Session ended', description: 'Returning to the kiosk welcome screen.' });
        } else {
          toast({ title: 'Could not end session', description: message.error || 'Please ask staff for help.', variant: 'destructive' });
        }
      }
    };
    window.addEventListener('message', receiveHostMessage);
    postToNativeHost('ready');
    return () => window.removeEventListener('message', receiveHostMessage);
  }, [embedded, toast]);

  useEffect(() => {
    if (!switcherOpen) return;
    for (const app of openApps) {
      if (app.windowId === undefined || previewRequests.current.has(app.windowId)) continue;
      previewRequests.current.add(app.windowId);
      postToNativeHost('get-window-preview', { windowId: app.windowId });
    }
  }, [openApps, switcherOpen]);

  useEffect(() => {
    if (embedded && activePage === 'apps') postToNativeHost('load-apps');
  }, [activePage, embedded]);

  useEffect(() => {
    if (!showSettings || !embedded) return;
    setSystemControlsLoading(true);
    setSystemControlsError(null);
    requestSystemControls();
  }, [showSettings, embedded, requestSystemControls]);
  useEffect(() => {
    if (!embedded || !showSettings) return;
    let active = true;
    const refresh = () => {
      if (active && document.visibilityState === 'visible') requestSystemControls();
    };
    refresh();
    const interval = window.setInterval(refresh, 15_000);
    const refreshOnVisible = () => { if (document.visibilityState === 'visible') refresh(); };
    window.addEventListener('focus', refresh);
    window.addEventListener('online', refresh);
    window.addEventListener('offline', refresh);
    document.addEventListener('visibilitychange', refreshOnVisible);
    return () => {
      active = false;
      window.clearInterval(interval);
      window.removeEventListener('focus', refresh);
      window.removeEventListener('online', refresh);
      window.removeEventListener('offline', refresh);
      document.removeEventListener('visibilitychange', refreshOnVisible);
    };
  }, [embedded, showSettings, requestSystemControls]);
  const openSettings = (section = 'Display') => {
    setSettingsSection(section);
    setShowSettings(true);
  };

  const sessionLabel = (() => {
    if (sessionSecsLeft === null) return '--:--';
    const h = Math.floor(sessionSecsLeft / 3600);
    const m = Math.floor((sessionSecsLeft % 3600) / 60);
    const s = sessionSecsLeft % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  })();
  const sessionUrgent = sessionSecsLeft !== null && sessionSecsLeft <= 300; // last 5 min

  const [sponsoredAds, setSponsoredAds] = useState<SponsoredAd[]>([]);
  const [tournamentCards, setTournamentCards] = useState<BrowseCard[]>([]);
  const [tournamentLoading, setTournamentLoading] = useState(true);
  const [tournamentError, setTournamentError] = useState<string | null>(null);
  const [activeAdIdx, setActiveAdIdx] = useState(0);
  const [adsExpanded, setAdsExpanded] = useState(false);
  const [readNotificationIds, setReadNotificationIds] = useState<string[]>([]);
  useEffect(() => {
    if (!SPONSOR_API_URL) return;
    let mounted = true;
    const controller = new AbortController();
    const refreshAds = async () => {
      try {
        const response = await fetch(`${SPONSOR_API_URL}/api/sponsors`, { signal: controller.signal });
        if (!response.ok) throw new Error(`Sponsor feed returned ${response.status}.`);
        const data = await response.json();
        const nextAds: SponsoredAd[] = Array.isArray(data?.sponsors) ? data.sponsors : [];
        if (!mounted) return;
        setSponsoredAds(nextAds);
        setActiveAdIdx((current) => nextAds.length ? current % nextAds.length : 0);
      } catch {
        // Keep the last successful campaign list if the API is temporarily offline.
      }
    };
    void refreshAds();
    const refreshId = setInterval(() => void refreshAds(), 60_000);
    return () => { mounted = false; controller.abort(); clearInterval(refreshId); };
  }, []);
  useEffect(() => {
    if (!SPONSOR_API_URL) { setTournamentLoading(false); return; }
    let mounted = true;
    const controller = new AbortController();
    const refreshTournaments = async () => {
      try {
        const response = await fetch(`${SPONSOR_API_URL}/api/sponsors?category=tournament&placement=tournament`, { signal: controller.signal });
        if (!response.ok) throw new Error(`Tournament feed returned ${response.status}.`);
        const data = await response.json();
        const nextCards = Array.isArray(data?.sponsors) ? data.sponsors.map((ad: TournamentApiAd) => mapTournamentAd(ad)) : [];
        if (!mounted) return;
        setTournamentCards(nextCards);
        setTournamentError(null);
      } catch (error) {
        if (!mounted || (error instanceof DOMException && error.name === 'AbortError')) return;
        setTournamentError(error instanceof Error ? error.message : 'Tournament feed unavailable.');
      } finally {
        if (mounted) setTournamentLoading(false);
      }
    };
    void refreshTournaments();
    const refreshId = setInterval(() => void refreshTournaments(), 60_000);
    return () => { mounted = false; controller.abort(); clearInterval(refreshId); };
  }, []);
  useEffect(() => {
    if (sponsoredAds.length < 2 || adsExpanded) return;
    const interval = window.setInterval(() => setActiveAdIdx((current) => (current + 1) % sponsoredAds.length), 3_500);
    return () => window.clearInterval(interval);
  }, [adsExpanded, sponsoredAds.length]);
  const rememberLaunch = (key: string) => {
    setRecentLaunches((current) => {
      const next = [key, ...current.filter((item) => item !== key)].slice(0, 24);
      try { window.localStorage.setItem(RECENT_LAUNCHES_KEY, JSON.stringify(next)); } catch { /* Persistence is best-effort. */ }
      return next;
    });
  };
  const recentEntries = recentLaunches.reduce<Array<{ kind: 'game'; game: typeof GAMES[number] } | { kind: 'app'; app: NativeShortcut }>>((entries, key) => {
    if (key.startsWith('game:')) { const game = GAMES.find((item) => item.id === Number(key.slice(5))); if (game) entries.push({ kind: 'game', game }); }
    else if (key.startsWith('app:')) { const app = nativeApps.find((item) => item.appId === key.slice(4)); if (app) entries.push({ kind: 'app', app }); }
    return entries;
  }, []);
  const sidebarGames = sidebarTab === 'pinned' ? homeLibraryGames.slice(0, 4) : homeLibraryGames;
  const currentCarouselAd = sponsoredAds[activeAdIdx] ?? null;
  const visibleAds = adsExpanded ? sponsoredAds : currentCarouselAd ? [currentCarouselAd] : [];
  const sponsoredNotifications = sponsoredAds.length > 0
    ? sponsoredAds.slice(0, 2).map((ad) => ({
      id: `sponsored-${ad.id}`,
      icon: Megaphone,
      tone: 'text-violet-200 bg-violet-300/10',
      title: ad.title,
      detail: `${ad.brand} · ${ad.desc}`,
      time: 'Sponsored',
      sponsored: true,
      redirectUrl: ad.redirectUrl,
      cta: ad.cta,
    }))
    : DEFAULT_AD_NOTIFICATIONS;
  const notificationItems = [...LAUNCHER_NOTIFICATIONS, ...sponsoredNotifications];
  const unreadNotifications = notificationItems.filter((item) => !readNotificationIds.includes(item.id)).length;
  const schedulePreview = (item: TaskbarPreviewItem, delay = 360) => {
    if (previewTimer.current) clearTimeout(previewTimer.current);
    previewTimer.current = setTimeout(() => { if (delay === 430) longPressTriggered.current = true; setTaskbarPreview(item); }, delay);
  };
  const cancelPreviewTimer = () => { if (previewTimer.current) clearTimeout(previewTimer.current); previewTimer.current = null; };
  const launchShortcut = (app: NativeShortcut) => { rememberLaunch(`app:${app.appId}`); setTaskbarPreview(null); postToNativeHost('launch-app', { appId: app.appId, appName: app.name }); };
  const focusOpenApp = (app: NativeShortcut) => { if (app.windowId !== undefined) { setSwitcherOpen(false); setTaskbarPreview(null); postToNativeHost('focus-app', { windowId: app.windowId }); } };
  const openMultitasking = () => {
    previewRequests.current.clear();
    setTaskbarPreview(null);
    setSwitcherOpen(true);
    postToNativeHost('refresh-open-apps');
  };
  const gameForDisplay = {
    ...activeGame,
    youtubeVideoId: activeGame.youtubeVideoId || activeGameAssets.youtubeVideoId || undefined,
    youtubeTitle: activeGameAssets.youtubeTitle || ('youtubeTitle' in activeGame && typeof activeGame.youtubeTitle === 'string' ? activeGame.youtubeTitle : undefined),
    fallbackCoverUrl: activeGame.coverUrl,
    fallbackHeroUrl: activeGame.heroUrl,
    coverUrl: activeGameAssets.coverUrl || activeGame.coverUrl,
    heroUrl: activeGameAssets.heroUrl || activeGame.heroUrl,
    logoUrl: activeGameAssets.logoUrl || activeGame.logoUrl,
  };
  const handlePlay = (game = activeGame) => {
    if (!embedded) {
      toast({ title: 'Desktop launcher required', description: 'Open this game from the installed Windows desktop launcher.' });
      return;
    }
    if (!nativeAppsLoaded) {
      postToNativeHost('load-apps');
      toast({ title: 'Checking installed games', description: 'Please wait a moment, then select Play again.' });
      return;
    }
    const shortcut = findGameShortcut(game.title, nativeApps);
    if (!shortcut) {
      toast({ title: 'Game shortcut not found', description: `Add a Windows Start-menu shortcut for ${game.title}, then refresh Apps.` });
      return;
    }
    setActiveGame(game);
    rememberLaunch(`game:${game.id}`);
    postToNativeHost('launch-app', { appId: shortcut.appId, appName: game.title, maximizeGame: true });
  };
  handlePlayRef.current = handlePlay;

  const handleSponsoredAdClick = (event: React.MouseEvent<HTMLAnchorElement>, redirectUrl: string) => {
    const url = normalizeExternalUrl(redirectUrl);
    if (!url) {
      event.preventDefault();
      toast({ title: 'Ad link unavailable', description: 'This sponsored offer has no valid destination configured.', variant: 'destructive' });
      return;
    }
    if (!desktopLinkHost) return;
    event.preventDefault();
    postToNativeHost('open-external-url', { url });
  };

  const handleTournamentJoin = (card: BrowseCard) => {
    if (card.id) void fetch(`${SPONSOR_API_URL}/api/sponsors/${encodeURIComponent(card.id)}/event`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'click', placement: 'tournament' }) }).catch(() => undefined);
    const url = normalizeExternalUrl(card.redirectUrl);
    if (!url) {
      toast({ title: 'Tournament link unavailable', description: 'This tournament has no valid registration destination configured.', variant: 'destructive' });
      return;
    }
    if (desktopLinkHost) postToNativeHost('open-external-url', { url });
    else window.open(url, '_blank', 'noopener,noreferrer');
  };

  const toggleFavoriteGame = (gameId: number) => {
    setFavoriteGameIds((current) => current.includes(gameId)
      ? current.filter((id) => id !== gameId)
      : [...current, gameId]);
  };

  const handleSelect = (game: typeof GAMES[0]) => {
    setActiveGame(game);
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0d0f14] isolate">

      {/* --- BACKGROUND HERO (video + thumbnail overlay) --- */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeGame.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="absolute inset-0 w-full h-full"
        >
          <GameBackground game={gameForDisplay} videosEnabled={mediaPreferences.videosEnabled} artworkEnabled={mediaPreferences.artworkEnabled} />
        </motion.div>
      </AnimatePresence>

      {/* Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-black/80 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f14]/95 via-black/20 to-transparent pointer-events-none" />

      {/* --- MAIN LAYOUT --- */}
      <div className="absolute inset-0 flex p-6 gap-6">

        {/* LEFT SIDEBAR */}
        <div className="flex flex-col justify-between w-12 h-full z-40 shrink-0">
          <button type="button" aria-label="Open multitasking app switcher" title="Multitasking · Win+Tab" onClick={openMultitasking} className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform group">
            <svg viewBox="220 170 830 810" className="h-7 w-7 fill-current text-black transition-colors group-hover:text-purple-600" aria-hidden="true">
              <path fillRule="evenodd" d="M641 185 L910 673 L237 916 Z M640 458 L509 702 L721 604 Z" />
              <path d="M686 795 L893 727 L1027 965 L830 905 Z" />
            </svg>
          </button>

          <QuickControlsRail
            embedded={embedded}
            systemControls={systemControls}
            systemControlsError={systemControlsError}
            loading={systemControlsLoading}
            activePage={activePage}
            onNavigate={setActivePage}
            onOpenBrowse={setBrowseOverlay}
            onOpenSettings={openSettings}
          />

          {/* Clock pill */}
          <LauncherClock />

          <button
            onClick={() => openSettings('Display')}
            className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors shadow-xl group"
          >
            <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
          </button>
        </div>

        {/* CENTER CONTENT */}
        <div className="flex-1 flex flex-col justify-between h-full relative z-20">
          <div className="mt-2 ml-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGame.id + '-badge'}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center"
              >
                <span className="px-4 py-1.5 rounded-full border border-white/30 bg-black/20 backdrop-blur-md text-sm font-medium text-white shadow-lg tracking-wide">
                  {activeGame.badge}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mb-8 ml-4 max-w-[600px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGame.id + '-text'}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {mediaPreferences.logosEnabled && gameForDisplay.logoUrl && <img
                  src={gameForDisplay.logoUrl}
                  alt={activeGame.title}
                  className="max-w-[340px] max-h-[160px] w-auto h-auto object-contain object-left mb-4 drop-shadow-2xl"
                  onError={(e) => {
                    const img = e.currentTarget as HTMLImageElement;
                    img.style.display = 'none';
                    const fallback = img.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'block';
                  }}
                />}
                <h1 className="font-display text-[5rem] font-bold tracking-tight text-white mb-4 leading-[0.9] uppercase drop-shadow-2xl" style={{ display: mediaPreferences.logosEnabled && gameForDisplay.logoUrl ? 'none' : 'block' }}>
                  {activeGame.title}
                </h1>
                <p className="text-white/80 text-base leading-relaxed mb-8 drop-shadow-md">
                  {activeGame.description}
                </p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handlePlay()}
                    className="group relative flex items-center justify-center h-12 px-8 rounded-full bg-white text-black font-semibold tracking-wide hover:bg-white/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                  >
                    <Play className="w-4 h-4 mr-2 fill-current" /> PLAY
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleFavoriteGame(activeGame.id)}
                    className="group flex items-center justify-center h-12 px-6 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white font-medium hover:bg-white/10 transition-all active:scale-95"
                  >
                    <Star className={`w-4 h-4 mr-2 transition-all ${isFavorited ? 'fill-yellow-400 text-yellow-400 scale-110' : 'text-white'}`} />
                    {isFavorited ? 'FAVORITED' : 'ADD TO FAVORITE'}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 mb-2">
            <button className="w-10 h-10 rounded-full border border-white/20 bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors">
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-[340px] flex flex-col gap-6 z-30 shrink-0">

          {/* Top bar */}
          <div className="relative flex items-center justify-end gap-2 h-12">
            <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-full pl-3 pr-2 py-1.5 flex items-center gap-2 shadow-xl">
              <button type="button" onClick={() => { setProfileMenuOpen(false); setShowAllGameChoices(false); setShowFavoriteGames((open) => !open); }} aria-label={favoriteGames.length > 0 ? `Open favorite games (${favoriteGames.length})` : 'Browse all games'} aria-haspopup="dialog" aria-expanded={showFavoriteGames} title={favoriteGames.length > 0 ? 'Favorite games' : 'All games'} className="grid h-7 w-7 shrink-0 place-items-center rounded-full transition hover:bg-white/10">
                <Star className={`h-3.5 w-3.5 ${favoriteGames.length > 0 ? 'fill-yellow-400 text-yellow-400' : 'text-white/60'}`} />
              </button>
              <div className="w-px h-4 bg-white/20 mx-1" />
              <div className="flex max-w-[132px] -space-x-1 overflow-x-auto no-scrollbar">
                {shortcutGames.map(game => (
                  <button
                    key={game.id}
                    onClick={() => { handleSelect(game); setShowFavoriteGames(false); }}
                    type="button"
                    aria-label={`Show ${game.title}`}
                    title={game.title}
                    className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border-2 border-black/80 transition-transform hover:z-10 hover:scale-110"
                  >
                    <img src={game.id === activeGame.id ? (activeGameAssets.iconUrl || gameForDisplay.coverUrl) : game.coverUrl} className="w-full h-full object-cover" alt={game.title}
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = game.id === activeGame.id ? gameForDisplay.heroUrl : game.heroUrl; }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {showFavoriteGames && (
              <div role="dialog" aria-label={favoriteGames.length > 0 && !showAllGameChoices ? 'Favorite games' : 'All games'} className="absolute right-0 top-14 z-[80] w-[320px] rounded-2xl border border-white/10 bg-[#101117]/95 p-3 shadow-2xl backdrop-blur-2xl">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[.14em] text-white">{favoriteGames.length > 0 && !showAllGameChoices ? 'Favorite games' : 'All games'}</p>
                    <p className="mt-1 text-[10px] text-white/45">{favoriteGames.length > 0 ? 'Saved on this PC' : 'Choose a game or add favorites.'}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {favoriteGames.length > 0 && (
                      <button type="button" onClick={() => setShowAllGameChoices((showAll) => !showAll)} className="rounded-full border border-white/10 px-2.5 py-1.5 text-[9px] font-semibold text-white/70 transition hover:bg-white/10 hover:text-white">
                        {showAllGameChoices ? 'Favorites' : 'All games'}
                      </button>
                    )}
                    <button type="button" onClick={() => setShowFavoriteGames(false)} aria-label="Close game list" className="grid h-7 w-7 place-items-center rounded-full text-white/55 transition hover:bg-white/10 hover:text-white">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="grid max-h-72 grid-cols-2 gap-2 overflow-y-auto pr-1">
                  {favoriteMenuGames.map((game) => {
                    const isGameFavorite = favoriteGameIds.includes(game.id);
                    return (
                      <div key={game.id} className="relative min-w-0">
                        <button type="button" onClick={() => { handleSelect(game); setShowFavoriteGames(false); }} aria-label={`Show ${game.title}`} className="flex w-full items-center gap-2 rounded-xl border border-white/[.07] bg-white/[.035] p-2 pr-9 text-left transition hover:border-white/20 hover:bg-white/[.08]">
                          <img src={game.coverUrl} alt="" className="h-9 w-9 shrink-0 rounded-lg object-cover" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[10px] font-semibold text-white">{game.title}</span>
                            <span className="mt-0.5 block text-[8px] uppercase tracking-wider text-white/40">{game.id === activeGame.id ? 'Selected' : 'Open game'}</span>
                          </span>
                        </button>
                        <button type="button" onClick={() => toggleFavoriteGame(game.id)} aria-label={isGameFavorite ? `Remove ${game.title} from favorites` : `Add ${game.title} to favorites`} title={isGameFavorite ? 'Remove favorite' : 'Add favorite'} className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-black/45 text-white/55 transition hover:bg-black/75 hover:text-yellow-300">
                          <Star className={`h-3.5 w-3.5 ${isGameFavorite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            <div className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={profileMenuOpen}
                aria-label="Open player session menu"
                onClick={() => { setShowFavoriteGames(false); setProfileMenuOpen((open) => !open); }}
                className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-full pl-1.5 pr-3 py-1.5 flex items-center gap-2.5 shadow-xl hover:bg-black/80 transition-colors"
              >
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ backgroundColor: USER.avatarColor }}>
                  {playerInitials || 'G'}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-white text-[13px] font-medium leading-none mb-1 whitespace-nowrap">{sessionPlayer}</span>
                  <span className={`text-[10px] leading-none flex items-center gap-2 whitespace-nowrap ${sessionUrgent ? 'text-red-400' : 'text-white/50'}`}>
                    <span className="font-mono">{sessionLabel}</span>
                    <span className="text-white/25">·</span>
                    <span>{sessionTerminal}</span>
                  </span>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-white/40 shrink-0 transition-transform ${profileMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {profileMenuOpen && (
                <>
                  <button type="button" aria-label="Close player menu" className="fixed inset-0 z-40 cursor-default" onClick={() => setProfileMenuOpen(false)} />
                  <div role="menu" className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-white/15 bg-[#11131c]/95 p-3 shadow-2xl backdrop-blur-2xl">
                    <div className="border-b border-white/10 px-3 pb-3">
                      <p className="truncate text-sm font-semibold text-white">{sessionPlayer}</p>
                      <p className="mt-1 text-xs text-white/45">Terminal {sessionTerminal}</p>
                      <div className="mt-3 flex items-center justify-between rounded-xl bg-white/[.05] px-3 py-2.5">
                        <span className="flex items-center gap-2 text-xs text-white/60"><Clock size={14}/>Time remaining</span>
                        <span className={`font-mono text-sm font-semibold ${sessionUrgent ? 'text-red-300' : 'text-violet-200'}`}>{sessionLabel}</span>
                      </div>
                      <div className="mt-2 rounded-xl border border-emerald-300/10 bg-emerald-300/[.04] px-3 py-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-white/55">Session price</span>
                          <span className="font-mono font-semibold text-white">&#8377;{DEMO_SESSION_PRICE}</span>
                        </div>
                        <div className="mt-1.5 flex items-center justify-between text-xs">
                          <span className="text-white/55">Demo credit deduction</span>
                          <span className="font-mono font-semibold text-emerald-200">&minus;&#8377;{DEMO_SESSION_PRICE}</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[10px] uppercase tracking-[.12em] text-white/35">
                          <span>Demo balance</span>
                          <span className="font-mono text-white/60">&#8377;{DEMO_CREDIT_BALANCE - DEMO_SESSION_PRICE}</span>
                        </div>
                      </div>
                      <p className="mt-2 text-[9px] uppercase tracking-[.12em] text-emerald-200/50">Demo credits only &middot; no real payment</p>
                    </div>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        if (!embedded) {
                          toast({ title: 'Terminal controls unavailable', description: 'Switch terminals from the desktop kiosk.' });
                          return;
                        }
                        setProfileMenuOpen(false);
                        setShowTerminalSwitch(true);
                      }}
                      className="mt-2 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-white/80 transition hover:bg-white/10"
                    >
                      <Monitor size={15} />Switch terminal
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      disabled={endingSession}
                      onClick={() => {
                        if (!embedded) {
                          toast({ title: 'Session controls unavailable', description: 'End this session from the kiosk.' });
                          return;
                        }
                        setEndSessionConfirmOpen(true);
                      }}
                      className="mt-2 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-200 transition hover:bg-red-400/10 disabled:opacity-50"
                    >
                      <LogOut size={15}/>{endingSession ? 'Ending session…' : 'End session'}
                    </button>
                  </div>
                </>
              )}
              <AnimatePresence>
                {showTerminalSwitch && (
                  <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Switch terminal"
                    className="fixed inset-0 z-[180] flex items-center justify-center bg-black/75 p-6 backdrop-blur-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onMouseDown={(event) => { if (event.target === event.currentTarget) setShowTerminalSwitch(false); }}
                  >
                    <motion.section
                      initial={{ opacity: 0, scale: 0.96, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: 12 }}
                      className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#10131d]/95 p-6 shadow-[0_28px_90px_rgba(0,0,0,.75)] backdrop-blur-2xl"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-violet-200/65">Terminal transfer</p>
                          <h2 className="mt-1 text-xl font-bold text-white">Choose another PC</h2>
                          <p className="mt-1 text-xs text-white/45">Current terminal: {sessionTerminal}</p>
                        </div>
                        <button type="button" onClick={() => setShowTerminalSwitch(false)} aria-label="Close terminal picker" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-white/60 transition hover:bg-white/10 hover:text-white"><X size={16} /></button>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-3">
                        {DEMO_TERMINAL_IDS.filter((terminalId) => terminalId !== sessionTerminal).map((terminalId) => (
                          <button
                            key={terminalId}
                            type="button"
                            onClick={() => toast({
                              title: `${terminalId} is a demo terminal`,
                              description: 'No session was moved. Live transfers need a shared terminal list and session service.',
                            })}
                            className="group rounded-2xl border border-white/10 bg-white/[.04] p-4 text-left transition hover:border-violet-300/35 hover:bg-violet-400/[.08]"
                          >
                            <span className="flex items-center justify-between gap-2">
                              <span className="flex items-center gap-2 text-sm font-semibold text-white"><Monitor size={16} className="text-violet-200" />{terminalId}</span>
                              <span className="rounded-full border border-amber-200/20 bg-amber-200/[.08] px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-amber-100/80">Demo</span>
                            </span>
                            <span className="mt-2 block text-[10px] text-white/40">Not connected to a real PC</span>
                          </button>
                        ))}
                      </div>

                      <p className="mt-4 rounded-xl border border-white/[.07] bg-black/20 px-3 py-2.5 text-[10px] leading-4 text-white/40">
                        Demo numbers are shown temporarily. They will be replaced when a real shared terminal list is available; this local-only build cannot confirm PC availability or transfer an active session between computers.
                      </p>
                    </motion.section>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div role="tablist" aria-label="Launcher filters" className="flex items-center justify-center gap-1 rounded-full border border-white/10 bg-black/40 p-1">
            {([
              ['recent', 'Recent'],
              ['pinned', 'Pinned'],
              ['all', 'All'],
              ['apps', 'Apps'],
            ] as const).map(([tab, label]) => (
              <button key={tab} type="button" role="tab" aria-selected={sidebarTab === tab} onClick={() => { setSidebarTab(tab); setTaskbarPreview(null); }} className={`min-w-0 flex-1 rounded-full border px-2 py-2 text-[8px] font-bold uppercase tracking-[.09em] transition duration-200 ${sidebarTab === tab ? 'border-white/15 bg-white/15 text-white shadow-[inset_0_0_12px_rgba(255,255,255,.06)]' : 'border-transparent text-white/45 hover:bg-white/[.06] hover:text-white/80'}`}>
                {label}
              </button>
            ))}
          </div>

          {/* Content row: tabbed game list left + ad carousel right */}
          <div className="flex-1 flex gap-3 min-h-0">

            {/* Game list — 1:1 square buttons, scrollable */}
            <div className="w-[108px] shrink-0 flex flex-col gap-2 overflow-y-auto no-scrollbar pb-2">
              {sidebarTab === 'apps' ? (
                nativeApps.length ? nativeApps.map((app) => (
                  <button key={app.appId} type="button" onClick={() => { if (longPressTriggered.current) { longPressTriggered.current = false; return; } launchShortcut(app); }}
                    onPointerDown={(event) => { if (event.pointerType === 'touch' || event.pointerType === 'pen') { longPressTriggered.current = false; schedulePreview({ type: 'app', app }, 430); } }}
                    onPointerUp={cancelPreviewTimer} onPointerCancel={cancelPreviewTimer}
                    onPointerEnter={(event) => { if (event.pointerType === 'mouse') schedulePreview({ type: 'app', app }); }} onPointerLeave={cancelPreviewTimer}
                    onFocus={() => schedulePreview({ type: 'app', app }, 0)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setTaskbarPreview({ type: 'app', app }); } }}
                    aria-label={`Preview or open ${app.name}`}
                    className="group relative w-full rounded-xl overflow-hidden shrink-0 border border-white/10 bg-[#11141d]/90 transition-all hover:border-violet-300/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300" style={{ aspectRatio: '1/1' }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"/><div className="absolute inset-0 flex items-center justify-center p-4"><img src={app.iconDataUrl} alt="" className="h-full w-full object-contain"/></div><div className="absolute bottom-0 left-0 right-0 p-2"><span className="inline-flex rounded-full border border-emerald-300/30 bg-emerald-400/10 px-1.5 py-0.5 text-[8px] font-bold uppercase text-emerald-200">Installed</span><p className="mt-1 truncate text-[10px] font-semibold text-white">{app.name}</p></div>
                  </button>
                )) : <div className="flex min-h-24 items-center justify-center rounded-xl border border-dashed border-white/10 px-3 text-center text-[9px] leading-4 text-white/40">Apps load from this PC during a desktop session.</div>
              ) : sidebarTab === 'recent' ? (
                recentEntries.length ? recentEntries.map((entry) => entry.kind === 'app' ? (
                  <button key={`recent-${entry.app.appId}`} type="button" onClick={() => { if (longPressTriggered.current) { longPressTriggered.current = false; return; } launchShortcut(entry.app); }}
                    onPointerDown={(event) => { if (event.pointerType === 'touch' || event.pointerType === 'pen') { longPressTriggered.current = false; schedulePreview({ type: 'app', app: entry.app }, 430); } }} onPointerUp={cancelPreviewTimer} onPointerCancel={cancelPreviewTimer}
                    onPointerEnter={(event) => { if (event.pointerType === 'mouse') schedulePreview({ type: 'app', app: entry.app }); }} onPointerLeave={cancelPreviewTimer} onFocus={() => schedulePreview({ type: 'app', app: entry.app }, 0)}
                    aria-label={`Preview or open ${entry.app.name}`} className="group relative w-full rounded-xl overflow-hidden shrink-0 border border-white/10 bg-[#11141d]/90 transition hover:border-violet-300/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300" style={{ aspectRatio: '1/1' }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"/><div className="absolute inset-0 flex items-center justify-center p-4"><img src={entry.app.iconDataUrl} alt="" className="h-full w-full object-contain"/></div><div className="absolute bottom-0 left-0 right-0 p-2"><span className="text-[8px] font-bold uppercase tracking-wider text-violet-200">Recently opened</span><p className="mt-1 truncate text-[10px] font-semibold text-white">{entry.app.name}</p></div>
                  </button>
                ) : (
                  <button key={`recent-game-${entry.game.id}`} type="button" onClick={() => { if (longPressTriggered.current) { longPressTriggered.current = false; return; } handleSelect(entry.game); }}
                    onPointerDown={(event) => { if (event.pointerType === 'touch' || event.pointerType === 'pen') { longPressTriggered.current = false; schedulePreview({ type: 'game', game: entry.game }, 430); } }} onPointerUp={cancelPreviewTimer} onPointerCancel={cancelPreviewTimer}
                    onPointerEnter={(event) => { if (event.pointerType === 'mouse') schedulePreview({ type: 'game', game: entry.game }); }} onPointerLeave={cancelPreviewTimer} onFocus={() => schedulePreview({ type: 'game', game: entry.game }, 0)}
                    onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setTaskbarPreview({ type: 'game', game: entry.game }); } }} aria-label={`Preview ${entry.game.title}`}
                    className={`group relative w-full rounded-xl overflow-hidden shrink-0 border transition-all duration-200 ${activeGame.id === entry.game.id ? 'border-white/30 ring-1 ring-white/20' : 'border-white/10 hover:border-violet-300/40'} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300`} style={{ aspectRatio: '1/1' }}>
                    <img src={entry.game.coverUrl} alt={entry.game.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"/><div className="absolute bottom-0 left-0 right-0 p-2"><span className="mb-1 inline-flex rounded-full border border-violet-300/25 bg-black/50 px-1.5 py-0.5 text-[7px] font-bold uppercase text-violet-100">Recently opened</span><p className="truncate text-[10px] font-semibold text-white">{entry.game.title}</p></div>
                  </button>
                )) : <div className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-violet-200/20 bg-violet-300/[.03] px-2 text-center text-[9px] leading-4 text-white/40"><Gamepad2 className="h-5 w-5 text-violet-200/40"/>Nothing opened yet</div>
              ) : sidebarGames.map((game) => (
                <button key={game.id} type="button" onClick={() => { if (longPressTriggered.current) { longPressTriggered.current = false; return; } handleSelect(game); }}
                  onPointerDown={(event) => { if (event.pointerType === 'touch' || event.pointerType === 'pen') { longPressTriggered.current = false; schedulePreview({ type: 'game', game }, 430); } }} onPointerUp={cancelPreviewTimer} onPointerCancel={cancelPreviewTimer}
                  onPointerEnter={(event) => { if (event.pointerType === 'mouse') schedulePreview({ type: 'game', game }); }} onPointerLeave={cancelPreviewTimer} onFocus={() => schedulePreview({ type: 'game', game }, 0)}
                  onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setTaskbarPreview({ type: 'game', game }); } }} aria-label={`Preview ${game.title}`}
                  className={`group relative w-full rounded-xl overflow-hidden shrink-0 border transition-all duration-200 ${activeGame.id === game.id ? 'border-white/30 ring-1 ring-white/20' : 'border-white/10 hover:border-violet-300/40'} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300`} style={{ aspectRatio: '1/1' }}>
                  <img src={game.id === activeGame.id ? (activeGameAssets.iconUrl || gameForDisplay.coverUrl) : game.coverUrl} alt={game.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" onError={(event) => { event.currentTarget.src = game.heroUrl; }}/><div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"/><div className="absolute bottom-0 left-0 right-0 p-2"><span className={`mb-1 inline-flex rounded-[4px] border px-1.5 py-0.5 text-[8px] font-bold uppercase leading-none ${getBadgeStyle(game.badge)}`}>{game.badge}</span><p className="truncate text-[10px] font-semibold text-white">{game.title}</p></div>
                </button>
              ))}
              <button
                onClick={() => setShowDiscover(true)}
                className="shrink-0 w-full h-9 rounded-xl border border-white/10 bg-[#0d0f14]/60 text-white/60 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-center text-[10px] font-medium gap-1"
              >
                MORE <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            {/* Compact sponsor cards and notification feed */}
            <div className="flex min-w-0 flex-1 flex-col gap-3 overflow-y-auto no-scrollbar pb-2">
              <section aria-labelledby="launcher-ads-title" className="shrink-0">
                <div className="mb-2 flex items-center justify-between px-1">
                  <h2 id="launcher-ads-title" className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-white/85">
                    <Megaphone className="h-3.5 w-3.5 text-white/70" /> Ads
                  </h2>
                  {sponsoredAds.length > 1 && (
                    <button type="button" onClick={() => setAdsExpanded((expanded) => !expanded)} className="rounded-md px-1.5 py-1 text-[9px] font-medium text-white/60 transition hover:bg-white/10 hover:text-white">
                      {adsExpanded ? 'Show Less' : 'View All'}
                    </button>
                  )}
                </div>
                {adsExpanded ? (
                  visibleAds.length ? (
                    <div className="grid grid-cols-2 gap-2">
                      {visibleAds.map((ad) => (
                        <motion.a key={ad.id} href={normalizeExternalUrl(ad.redirectUrl) ?? '#'} onClick={(event) => handleSponsoredAdClick(event, ad.redirectUrl)} target="_blank" rel="noopener noreferrer" aria-label={`${ad.brand}: ${ad.title}. ${ad.cta}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="group relative aspect-[4/5] min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#15151d] shadow-lg transition hover:border-white/30">
                          <img src={ad.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                          <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/5" />
                          <span className="absolute left-1.5 top-1.5 rounded-full border border-white/20 bg-black/40 px-1.5 py-0.5 text-[6px] font-bold uppercase tracking-wider text-white/75 backdrop-blur">Ad</span>
                          <span className={`absolute right-1.5 top-1.5 grid h-5 min-w-5 place-items-center rounded-full border border-white/20 px-1 text-[6px] font-black text-white backdrop-blur ${ad.badgeColor}`}>{ad.brand}</span>
                          <span className="absolute inset-x-0 bottom-0 p-2 text-left">
                            <span className="block truncate text-[7px] font-semibold uppercase tracking-wider text-white/60">{ad.eyebrow}</span>
                            <span className="mt-0.5 line-clamp-2 block text-[9px] font-bold leading-tight text-white">{ad.title}</span>
                            <span className="mt-1.5 flex items-center justify-between gap-1"><span className="truncate text-[8px] font-semibold text-white/85">{ad.price}</span><span className="shrink-0 rounded-full bg-white px-2 py-1 text-[7px] font-bold uppercase text-black">{ad.cta}</span></span>
                          </span>
                        </motion.a>
                      ))}
                    </div>
                  ) : (
                    <div className="flex min-h-20 items-center justify-center rounded-xl border border-dashed border-white/10 bg-black/20 px-3 text-center text-[9px] leading-4 text-white/40">Sponsored offers will appear here.</div>
                  )
                ) : currentCarouselAd ? (
                  <div className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#15151d] shadow-lg" style={{ aspectRatio: '4 / 5' }}>
                    <AnimatePresence mode="wait">
                      <motion.a key={currentCarouselAd.id} href={normalizeExternalUrl(currentCarouselAd.redirectUrl) ?? '#'} onClick={(event) => handleSponsoredAdClick(event, currentCarouselAd.redirectUrl)} target="_blank" rel="noopener noreferrer" aria-label={`${currentCarouselAd.brand}: ${currentCarouselAd.title}. ${currentCarouselAd.cta}`} initial={{ opacity: 0, scale: 1.035 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.42, ease: 'easeInOut' }} className="absolute inset-0 block">
                        <img src={currentCarouselAd.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
                        <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/5" />
                        <span className="absolute left-2 top-2 rounded-full border border-white/20 bg-black/40 px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wider text-white/75 backdrop-blur">Ad</span>
                        <span className={`absolute right-2 top-2 grid h-6 min-w-6 place-items-center rounded-full border border-white/20 px-1.5 text-[7px] font-black text-white backdrop-blur ${currentCarouselAd.badgeColor}`}>{currentCarouselAd.brand}</span>
                        <span className="absolute inset-x-0 bottom-0 p-3 text-left">
                          <span className="block truncate text-[8px] font-semibold uppercase tracking-wider text-white/60">{currentCarouselAd.eyebrow}</span>
                          <span className="mt-1 line-clamp-2 block text-[11px] font-bold leading-tight text-white">{currentCarouselAd.title}</span>
                          <span className="mt-2 flex items-center justify-between gap-2"><span className="truncate text-[9px] font-semibold text-white/85">{currentCarouselAd.price}</span><span className="shrink-0 rounded-full bg-white px-2.5 py-1.5 text-[8px] font-bold uppercase text-black">{currentCarouselAd.cta}</span></span>
                        </span>
                      </motion.a>
                    </AnimatePresence>
                    {sponsoredAds.length > 1 && <div className="absolute bottom-1 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/35 px-2 py-1 backdrop-blur">{sponsoredAds.map((ad, index) => <button key={ad.id} type="button" aria-label={`Show ${ad.brand} ad`} aria-current={index === activeAdIdx ? 'true' : undefined} onClick={() => setActiveAdIdx(index)} className={`h-1.5 rounded-full transition-all ${index === activeAdIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/80'}`} />)}</div>}
                  </div>
                ) : (
                  <div className="flex min-h-20 items-center justify-center rounded-xl border border-dashed border-white/10 bg-black/20 px-3 text-center text-[9px] leading-4 text-white/40">
                    Sponsored offers will appear here.
                  </div>
                )}
              </section>

              <section aria-labelledby="launcher-featured-ad-title" className="shrink-0">
                <div className="mb-2 flex items-center justify-between px-1">
                  <h2 id="launcher-featured-ad-title" className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[.11em] text-white/75">
                    <Megaphone className="h-3 w-3 text-violet-200/80" /> Featured Ad
                  </h2>
                  <span className="text-[7px] font-medium tracking-wide text-white/35">1080 × 566</span>
                </div>
                <motion.button
                  type="button"
                  onClick={() => setShowDiscover(true)}
                  aria-label="Explore featured gaming rewards"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-[#11121a] text-left shadow-lg transition hover:border-violet-200/40"
                  style={{ aspectRatio: '1080 / 566' }}
                >
                  <img src="/featured-ad-landscape-1080x566.png" alt="Neon tournament trophy and game controller in a dark esports arena" className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
                  <span className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/5" />
                  <span className="absolute left-2 top-2 rounded-full border border-white/20 bg-black/40 px-1.5 py-0.5 text-[6px] font-bold uppercase tracking-wider text-white/75 backdrop-blur">Featured</span>
                  <span className="absolute inset-y-0 left-0 flex max-w-[70%] flex-col justify-end p-3 text-left">
                    <span className="text-[7px] font-semibold uppercase tracking-[.16em] text-violet-100/70">Your next win starts here</span>
                    <span className="mt-1 text-[12px] font-black uppercase leading-[1.05] tracking-wide text-white">Play more.<br />Win big.</span>
                    <span className="mt-2 inline-flex w-fit items-center rounded-full bg-white px-2.5 py-1 text-[7px] font-bold uppercase tracking-wider text-black transition group-hover:bg-violet-100">Explore games</span>
                  </span>
                </motion.button>
              </section>

              <section aria-labelledby="launcher-notifications-title" className="shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-black/35 shadow-xl backdrop-blur-xl">
                <header className="flex items-center justify-between border-b border-white/[.07] px-2.5 py-2">
                  <h2 id="launcher-notifications-title" className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[.11em] text-white/85">
                    <Bell className="h-3.5 w-3.5 text-white/70" /> Notifications
                  </h2>
                  {unreadNotifications > 0 && <span aria-label={`${unreadNotifications} unread notifications`} className="grid h-4 min-w-4 place-items-center rounded-full bg-amber-400 px-1 text-[8px] font-black text-black">{unreadNotifications}</span>}
                </header>
                <div className="divide-y divide-white/[.06]">
                  {notificationItems.map((notification) => {
                    const Icon = notification.icon;
                    const isRead = readNotificationIds.includes(notification.id);
                    return (
                      <button
                        key={notification.id}
                        type="button"
                        aria-label={`${notification.sponsored ? 'Sponsored message: ' : ''}${notification.title} ${notification.detail}${notification.cta ? `, ${notification.cta}` : ''}, ${isRead ? 'read' : 'unread'}`}
                        aria-pressed={isRead}
                        onClick={() => {
                          setReadNotificationIds((current) => current.includes(notification.id) ? current : [...current, notification.id]);
                          const url = notification.redirectUrl ? normalizeExternalUrl(notification.redirectUrl) : null;
                          if (url) {
                            if (desktopLinkHost) postToNativeHost('open-external-url', { url });
                            else window.open(url, '_blank', 'noopener,noreferrer');
                          }
                        }}
                        className={`flex w-full items-center gap-2 px-2.5 py-2 text-left transition hover:bg-white/[.06] ${isRead ? 'opacity-55' : ''}`}
                      >
                        <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg ${notification.tone}`}><Icon className="h-3 w-3" /></span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-1">
                            <span className="truncate text-[8px] font-semibold leading-tight text-white/90">{notification.title}</span>
                            {notification.sponsored ? <span className="shrink-0 rounded-full border border-violet-200/20 bg-violet-300/10 px-1.5 py-0.5 text-[6px] font-bold uppercase tracking-wider text-violet-100/80">Sponsored</span> : <span className="shrink-0 text-[7px] text-white/35">{notification.time}</span>}
                          </span>
                          <span className="mt-0.5 block truncate text-[7px] leading-tight text-white/50">{notification.detail}{notification.sponsored && notification.cta ? ` · ${notification.cta}` : ''}</span>
                        </span>
                        {!isRead && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,.7)]" />}
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>

          </div>
        </div>


      </div>

      {/* --- PAGES --- */}
      <AnimatePresence>
        {activePage === 'games' && (
          <GamesPage
            key="games"
            onBack={() => setActivePage('home')}
            onSelectGame={(game) => {
              const selectedGame = GAMES.find((item) => item.id === game.id) ?? { ...game, videoUrl: '' };
              handleSelect(selectedGame);
              setActivePage('home');
              handlePlay(selectedGame);
            }}
            onNavigate={setActivePage}
            videosEnabled={mediaPreferences.videosEnabled}
            artworkEnabled={mediaPreferences.artworkEnabled}
            logosEnabled={mediaPreferences.logosEnabled}
            useInstalledShortcuts={embedded}
            installedGames={discoveredGames}
            discoveryProgress={gameDiscoveryProgress}
            loadingInstalledShortcuts={embedded && (!nativeAppsLoaded || gameDiscoveryProgress.checked < gameDiscoveryProgress.total)}
            onLaunchShortcut={(appId, appName) => { rememberLaunch(`app:${appId}`); postToNativeHost('launch-app', { appId, appName, maximizeGame: true }); }}
          />
        )}
        {activePage === 'apps' && (
          <AppsPage
            key="apps"
            onBack={() => setActivePage('home')}
            onNavigate={setActivePage}
            useInstalledShortcuts={embedded}
            installedShortcuts={nativeApps}
            loadingInstalledShortcuts={embedded && !nativeAppsLoaded}
            discoveryProgress={nativeAppsProgress ?? undefined}
            discoveryError={nativeAppsError ?? undefined}
            onLaunchShortcut={(appId, appName) => { rememberLaunch(`app:${appId}`); postToNativeHost('launch-app', { appId, appName}); }}
            onRefreshShortcuts={() => postToNativeHost('refresh-apps')}
            onOpenControls={(section) => openSettings(section ?? 'Display')}
          />
        )}
        {activePage === 'food' && (
          <FoodPage
            key="food"
            onBack={() => setActivePage('home')}
            onNavigate={setActivePage}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {browseOverlay && (
          <BrowseOverlayModal
            key={browseOverlay}
            mode={browseOverlay}
            onClose={() => setBrowseOverlay(null)}
            tournamentCards={tournamentCards}
            tournamentLoading={tournamentLoading}
            tournamentError={tournamentError}
            onTournamentJoin={handleTournamentJoin}
          />
        )}
      </AnimatePresence>

      <TaskbarPreview
        open={switcherOpen}
        apps={openApps as SwitcherApp[]}
        onClose={() => setSwitcherOpen(false)}
        onSwitch={focusOpenApp}
      />

      {/* --- MODALS --- */}
      <AnimatePresence>
        <AnimatePresence>{startPopupOpen && <AiravotoStartPopup games={homeLibraryGames} apps={nativeApps} recent={recentEntries} ads={sponsoredAds} activeAdIdx={activeAdIdx} onAdIndexChange={setActiveAdIdx} loaded={nativeAppsLoaded} onClose={()=>setStartPopupOpen(false)} onLaunchGame={(game)=>handlePlay(game)} onLaunchApp={launchShortcut} onAdClick={handleSponsoredAdClick}/>}</AnimatePresence>
      {showDiscover && (
          <DiscoverModal
            key="discover"
            onClose={() => setShowDiscover(false)}
            onSelect={handleSelect}
            games={homeLibraryGames}
          />
        )}
        {showSettings && (
          <SettingsModal
            key="settings"
            onClose={() => setShowSettings(false)}
            embedded={embedded}
            initialSection={settingsSection}
            systemControls={systemControls}
            loading={systemControlsLoading}
            error={systemControlsError}
            onRefresh={() => {
              setSystemControlsLoading(true);
              setSystemControlsError(null);
              requestSystemControls();
            }}
            onSetVolume={(percent) => postToNativeHost('set-master-volume', { percent })}
            onSetMute={(muted) => postToNativeHost('set-master-mute', { muted })}
            onOpenWindowsSettings={(page) => postToNativeHost('open-windows-settings', { page })}
            mediaPreferences={mediaPreferences}
            onMediaPreferenceChange={(key, enabled) => setMediaPreferences((current) => ({ ...current, [key]: enabled }))}
          />
        )}
        {endSessionConfirmOpen && (
          <EndSessionConfirmModal
            busy={endingSession}
            player={sessionPlayer}
            onCancel={() => setEndSessionConfirmOpen(false)}
            onConfirm={() => {
              setEndingSession(true);
              postToNativeHost('end-session');
            }}
          />
        )}
      </AnimatePresence>

    </div>
  );
}

function EndSessionConfirmModal({
  busy,
  player,
  onCancel,
  onConfirm,
}: {
  busy: boolean;
  player: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 px-5 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busy) onCancel();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="end-session-title"
        className="w-full max-w-md rounded-3xl border border-violet-200/20 bg-[#151522]/95 p-7 text-white shadow-[0_24px_100px_rgba(0,0,0,.6)]"
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      >
        <div className="flex items-start gap-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-amber-200/25 bg-amber-400/15 text-amber-200">
            <AlertTriangle size={23} />
          </div>
          <div>
            <h2 id="end-session-title" className="text-xl font-semibold tracking-tight">End gaming session?</h2>
            <p className="mt-1 text-sm text-white/50">Airavoto Dynamic · Session control</p>
          </div>
        </div>
        <p className="mt-6 text-sm leading-6 text-white/70">
          This will end <strong className="font-semibold text-white">{player}</strong>’s session immediately and return this PC to the kiosk welcome screen.
        </p>
        <p className="mt-4 text-xs text-white/40">Press Enter to end · Esc to keep playing</p>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onCancel} disabled={busy} className="rounded-xl border border-white/10 bg-white/[.05] px-5 py-3 text-sm font-semibold text-white/75 transition hover:bg-white/10 disabled:opacity-50">
            Keep playing
          </button>
          <button type="button" onClick={onConfirm} disabled={busy} className="inline-flex items-center gap-2 rounded-xl border border-red-200/25 bg-red-500/80 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-500 disabled:cursor-wait disabled:opacity-60">
            {busy ? <LoaderCircle size={16} className="animate-spin" /> : <LogOut size={16} />}
            {busy ? 'Ending session…' : 'End session'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
