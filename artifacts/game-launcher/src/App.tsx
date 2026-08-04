import React, { useState, useEffect } from 'react';
import GamesPage from './pages/GamesPage';
import AppsPage from './pages/AppsPage';
import FoodPage from './pages/FoodPage';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Star, ChevronDown, ChevronRight,
  Users, ArrowUpRight, Settings, X, Search, Gamepad2, Bell, Shield,
  UtensilsCrossed, AppWindow,
  Monitor, Volume2, Wifi, HardDrive, Sliders,
  BatteryMedium, Signal, Bluetooth
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';

// --- DATA ---
const GAMES = [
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
    coverUrl: "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game-pro/b0807e131a84b2227f39f5ee7f99d93b-576x324.jpg",
    heroUrl: "https://cmsassets.rgpub.io/sanity/images/dsfx7636/game-pro/dc39ec90bba7a19df2f2bade0dfdabf1e6c3e289-3840x2160.jpg",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Valorant_logo_-_pink_color_version.svg/512px-Valorant_logo_-_pink_color_version.svg.png",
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
    videoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/257333619/movie480_vp9.webm",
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
    videoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/256767979/movie480_vp9.webm",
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
    videoUrl: "https://cdn.cloudflare.steamstatic.com/steam/apps/256692021/movie480_vp9.webm",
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
    coverUrl: "https://cdn2.unrealengine.com/egs-fortnite-epicgames-ic1-400x400-a780c7c7c9de.jpg",
    heroUrl: "https://cdn2.unrealengine.com/fortnite-chapter5-s4-keyart-1920x1080-1920x1080-e3c4a3c2ca3e.jpg",
    logoUrl: "https://cdn2.unrealengine.com/Fortnite/fortnite-game/en-US/gamehub/07BR_GameHub_KeyArt_1920x1080-1920x1080-d7b5a36c48dd.jpg",
    videoUrl: "",
    tags: ["Battle Royale", "Building", "Free to Play"],
    publisher: "Epic Games",
    rating: 4.1,
  },
];

// Games shown in the main sidebar list (first 6)
const SIDEBAR_GAMES = GAMES.slice(0, 6);
const PINNED_GAMES = GAMES.slice(0, 4);

// --- DEMO SPONSORED ADS (fake, placeholder content) ---
const SPONSORED_ADS = [
  {
    id: 'ad-sony',
    afterIdx: 2,
    brand: 'SONY',
    badgeColor: 'bg-white/10',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    eyebrow: 'New Launch',
    title: 'WH-1000XM5',
    desc: 'Industry-leading noise cancellation. 30-hr battery. Your world, your sound.',
    price: '₹29,990',
    cta: 'Shop Now',
  },
  {
    id: 'ad-bookmyshow',
    afterIdx: 4,
    brand: 'BMS',
    badgeColor: 'bg-red-500/20',
    imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80',
    eyebrow: 'In Cinemas Friday',
    title: 'Dune: Awakening',
    desc: 'Book your tickets now before the show sells out. Available in IMAX & 4DX.',
    price: 'From ₹180',
    cta: 'Book Now',
  },
  {
    id: 'ad-phone',
    afterIdx: 5,
    brand: 'NOVA',
    badgeColor: 'bg-blue-500/20',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80',
    eyebrow: 'Just Dropped',
    title: 'Nova X12 Pro',
    desc: 'Titanium build. 200MP camera. The fastest chip we\'ve ever shipped.',
    price: '₹64,999',
    cta: 'Pre-order',
  },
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
function DiscoverModal({ onClose, onSelect }: { onClose: () => void; onSelect: (g: typeof GAMES[0]) => void }) {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const tags = ['All', 'FPS', 'RPG', 'Open World', 'Battle Royale', 'Strategy', 'Survival', 'Free to Play'];

  const filtered = GAMES.filter(g => {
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
        className="absolute inset-x-16 inset-y-12 z-50 flex flex-col rounded-3xl overflow-hidden
                   bg-black/50 backdrop-blur-2xl border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.8)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 pt-7 pb-5 border-b border-white/10 shrink-0">
          <div>
            <h2 className="font-display text-2xl font-bold text-white tracking-wide uppercase">Discover Games</h2>
            <p className="text-white/50 text-sm mt-0.5">{GAMES.length} games in your library</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search + Tags */}
        <div className="px-8 py-4 shrink-0 space-y-3 border-b border-white/5">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search games..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-white/30 text-sm outline-none focus:border-purple-500/50 focus:bg-white/8 transition-all"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {tags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                  activeTag === tag
                    ? 'bg-purple-600/40 border-purple-500/60 text-purple-200'
                    : 'bg-white/5 border-white/10 text-white/50 hover:text-white hover:bg-white/10'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Game Grid */}
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar">
          <div className="grid grid-cols-4 gap-4">
            {filtered.map((game, i) => (
              <motion.button
                key={game.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => { onSelect(game); onClose(); }}
                className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all hover:scale-[1.03] hover:shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
              >
                <div className="aspect-[3/4] relative">
                  <img
                    src={game.coverUrl}
                    alt={game.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = game.heroUrl; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <span className={`inline-flex px-1.5 py-0.5 rounded-[4px] text-[9px] font-bold uppercase tracking-wider border leading-none mb-1.5 ${getBadgeStyle(game.badge)}`}>
                      {game.badge}
                    </span>
                    <p className="text-white text-xs font-semibold leading-tight truncate">{game.title}</p>
                    <p className="text-white/50 text-[10px] truncate">{game.publisher}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center h-40 text-white/30">
              <Gamepad2 className="w-10 h-10 mb-3" />
              <p className="text-sm">No games found</p>
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}

// --- SETTINGS MODAL ---
const SETTINGS_SECTIONS = [
  { icon: Monitor,   label: 'Display',        desc: 'Resolution, refresh rate, V-Sync' },
  { icon: Volume2,   label: 'Audio',          desc: 'Master volume, spatial audio, EQ' },
  { icon: Gamepad2,  label: 'Controllers',    desc: 'Deadzone, vibration, button mapping' },
  { icon: Wifi,      label: 'Network',        desc: 'Download region, bandwidth limits' },
  { icon: Shield,    label: 'Privacy',        desc: 'Friends visibility, activity sharing' },
  { icon: HardDrive, label: 'Storage',        desc: 'Install location, cache management' },
  { icon: Bell,      label: 'Notifications',  desc: 'Friend alerts, game updates' },
  { icon: Sliders,   label: 'Accessibility',  desc: 'Colorblind mode, UI scale, subtitles' },
];

function SettingsModal({ onClose }: { onClose: () => void }) {
  const [active, setActive] = useState('Display');
  const [volume, setVolume] = useState(80);
  const [notifs, setNotifs] = useState(true);
  const [spatial, setSpatial] = useState(false);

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
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 no-scrollbar space-y-5">
            {active === 'Display' && (
              <>
                <SettingRow label="Resolution" value="1920 × 1080" />
                <SettingRow label="Refresh Rate" value="144 Hz" />
                <SettingToggle label="V-Sync" sub="Eliminates screen tearing" checked={false} />
                <SettingToggle label="HDR" sub="High dynamic range output" checked={true} />
                <SettingRow label="Display Mode" value="Fullscreen" />
                <SettingRow label="UI Scale" value="100%" />
              </>
            )}
            {active === 'Audio' && (
              <>
                <div className="bg-white/5 rounded-2xl p-5 border border-white/8">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-white text-sm font-medium">Master Volume</span>
                    <span className="text-purple-400 font-bold text-sm">{volume}%</span>
                  </div>
                  <input
                    type="range" min={0} max={100} value={volume}
                    onChange={e => setVolume(+e.target.value)}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>
                <SettingToggle label="Spatial Audio" sub="3D positional sound" checked={spatial} onToggle={() => setSpatial(!spatial)} />
                <SettingRow label="Output Device" value="Headphones (Default)" />
                <SettingRow label="Sample Rate" value="48 kHz" />
              </>
            )}
            {active === 'Privacy' && (
              <>
                <SettingToggle label="Show Online Status" sub="Friends can see when you're active" checked={true} />
                <SettingToggle label="Share Game Activity" sub="Broadcast what you're playing" checked={notifs} onToggle={() => setNotifs(!notifs)} />
                <SettingToggle label="Allow Friend Requests" sub="From non-friends" checked={false} />
                <SettingRow label="Profile Visibility" value="Friends Only" />
              </>
            )}
            {active === 'Notifications' && (
              <>
                <SettingToggle label="Friend Online Alerts" sub="Notify when friends come online" checked={notifs} onToggle={() => setNotifs(!notifs)} />
                <SettingToggle label="Game Updates" sub="New patches and DLC" checked={true} />
                <SettingToggle label="Achievement Unlocked" sub="Pop-up when you earn a trophy" checked={true} />
                <SettingToggle label="Do Not Disturb" sub="Silence all notifications" checked={false} />
              </>
            )}
            {!['Display','Audio','Privacy','Notifications'].includes(active) && (
              <div className="flex flex-col items-center justify-center h-40 text-white/20">
                <Settings className="w-10 h-10 mb-3 animate-spin" style={{ animationDuration: '8s' }} />
                <p className="text-sm">Settings coming soon</p>
              </div>
            )}
          </div>

          <div className="px-8 py-5 border-t border-white/8 flex justify-end gap-3 shrink-0">
            <button onClick={onClose} className="px-5 py-2 rounded-xl border border-white/15 text-white/60 hover:text-white hover:bg-white/5 text-sm transition-all">
              Cancel
            </button>
            <button className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-all">
              Save Changes
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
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

// --- GAME BACKGROUND (thumbnail → video transition) ---
// Video plays at the bottom layer immediately.
// Hero thumbnail sits on top as an overlay, stays for 5 seconds, then fades out
// to reveal the video — but ONLY if the video actually loaded successfully.
// If the video fails or is absent, the thumbnail stays permanently.
function GameBackground({ game }: { game: typeof GAMES[0] }) {
  const [thumbnailVisible, setThumbnailVisible] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reset on game change (component remounts via parent key, but be safe)
  useEffect(() => {
    setThumbnailVisible(true);
    setVideoLoaded(false);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [game.id]);

  // Start the 5s countdown only once the video can actually play
  const handleVideoCanPlay = () => {
    if (videoLoaded) return;
    setVideoLoaded(true);
    timerRef.current = setTimeout(() => setThumbnailVisible(false), 5000);
  };

  const handleVideoError = () => {
    // Video failed — keep thumbnail visible forever
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  // Detect video MIME type: use mp4 for .mp4 URLs, webm for .webm
  const videoType = game.videoUrl.includes('.mp4') ? 'video/mp4' : 'video/webm';

  return (
    <div className="absolute inset-0 w-full h-full">
      {/* Layer 1 (bottom): video — loads and plays immediately.
          Uses min-width/min-height + translate instead of object-fit:cover
          so it truly fills any container aspect ratio with no black bars. */}
      {game.videoUrl && (
        <video
          key={game.videoUrl}
          autoPlay muted loop playsInline
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            minWidth: '100%',
            minHeight: '100%',
            width: 'auto',
            height: 'auto',
            transform: 'translate(-50%, -50%)',
          }}
          onCanPlay={handleVideoCanPlay}
          onError={handleVideoError}
        >
          <source src={game.videoUrl} type={videoType} />
        </video>
      )}
      {/* Layer 2 (top): hero thumbnail — starts visible, fades out after 5s once video loads */}
      <motion.img
        src={game.heroUrl}
        alt={game.title}
        className="absolute inset-0 w-full h-full object-cover object-top"
        initial={{ opacity: 1 }}
        animate={{ opacity: thumbnailVisible ? 1 : 0 }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
        onError={(e) => { (e.currentTarget as HTMLImageElement).src = game.coverUrl; }}
      />
    </div>
  );
}

// --- APP SHELL ---
export default function App() {
  return (
    <TooltipProvider delayDuration={150}>
      <div className="w-screen h-screen overflow-hidden bg-[#0d0f14]">
        <Launcher />
      </div>
      <Toaster />
    </TooltipProvider>
  );
}

// --- MAIN LAUNCHER ---
function Launcher() {
  const [activeGame, setActiveGame] = useState(GAMES[0]);
  const [isFavorited, setIsFavorited] = useState(false);
  const [showDiscover, setShowDiscover] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [activePage, setActivePage] = useState<'home' | 'games' | 'apps' | 'food'>('home');
  const [now, setNow] = useState(new Date());
  const [sessionSecsLeft, setSessionSecsLeft] = useState(3600);
  const { toast } = useToast();

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setSessionSecsLeft(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, []);

  const sessionLabel = (() => {
    const h = Math.floor(sessionSecsLeft / 3600);
    const m = Math.floor((sessionSecsLeft % 3600) / 60);
    const s = sessionSecsLeft % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  })();
  const sessionUrgent = sessionSecsLeft <= 300; // last 5 min

  const [activeAdIdx, setActiveAdIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActiveAdIdx(i => (i + 1) % SPONSORED_ADS.length), 3500);
    return () => clearInterval(id);
  }, []);

  const handlePlay = () => {
    toast({ title: "Launching game...", description: `Starting ${activeGame.title}. Please wait.` });
  };

  const handleSelect = (game: typeof GAMES[0]) => {
    setActiveGame(game);
    setIsFavorited(false);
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
          <GameBackground game={activeGame} />
        </motion.div>
      </AnimatePresence>

      {/* Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-black/80 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f14]/95 via-black/20 to-transparent pointer-events-none" />

      {/* --- MAIN LAYOUT --- */}
      <div className="absolute inset-0 flex p-6 gap-6">

        {/* LEFT SIDEBAR */}
        <div className="flex flex-col justify-between w-12 h-full z-20 shrink-0">
          <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform group">
            <div className="flex gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-black group-hover:bg-purple-600 transition-colors" />
              <div className="w-2.5 h-2.5 rounded-full bg-black group-hover:bg-purple-600 transition-colors" />
            </div>
          </button>

          <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-full py-3 flex flex-col items-center gap-4 shadow-xl overflow-hidden">
            <button
              onClick={() => setActivePage('food')}
              className={`transition-colors hover:scale-110 ${activePage === 'food' ? 'text-orange-400' : 'text-white/40 hover:text-white'}`}
              title="Food"
            >
              <UtensilsCrossed className="w-5 h-5" />
            </button>
            <button
              onClick={() => setActivePage('apps')}
              className={`transition-colors hover:scale-110 ${activePage === 'apps' ? 'text-white' : 'text-white/40 hover:text-white'}`}
              title="Apps"
            >
              <AppWindow className="w-5 h-5" />
            </button>
            <button
              onClick={() => setActivePage('games')}
              className={`transition-colors hover:scale-110 ${activePage === 'games' ? 'text-white' : 'text-white/40 hover:text-white'}`}
              title="Games"
            >
              <Gamepad2 className="w-5 h-5" />
            </button>

            <div className="w-6 h-px bg-white/10" />

            <div className="flex flex-col items-center gap-1 cursor-default" title="WiFi — Connected">
              <Wifi className="w-4 h-4 text-white/50" />
              <div className="flex gap-[2px] items-end h-2">
                <div className="w-[2px] h-1 rounded-sm bg-white/40" />
                <div className="w-[2px] h-1.5 rounded-sm bg-white/40" />
                <div className="w-[2px] h-2 rounded-sm bg-white/40" />
              </div>
            </div>

            <div className="flex flex-col items-center gap-1 cursor-default" title="Volume — 72%">
              <Volume2 className="w-4 h-4 text-white/50" />
              <div className="w-1 h-8 bg-white/10 rounded-full overflow-hidden flex flex-col-reverse">
                <div className="w-full bg-white/50 rounded-full" style={{ height: '72%' }} />
              </div>
            </div>

          </div>

          {/* Clock pill */}
          <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-full px-2 py-2 flex flex-col items-center gap-0.5 shadow-xl cursor-default">
            <span className="text-white text-[10px] font-semibold tabular-nums leading-none">
              {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
            </span>
            <span className="text-white/40 text-[9px] leading-none">
              {now.toLocaleDateString([], { month: 'short', day: 'numeric' })}
            </span>
          </div>

          <button
            onClick={() => setShowSettings(true)}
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
                <img
                  src={activeGame.logoUrl}
                  alt={activeGame.title}
                  className="max-w-[340px] max-h-[160px] w-auto h-auto object-contain object-left mb-4 drop-shadow-2xl"
                  onError={(e) => {
                    const img = e.currentTarget as HTMLImageElement;
                    img.style.display = 'none';
                    const fallback = img.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'block';
                  }}
                />
                <h1 className="font-display text-[5rem] font-bold tracking-tight text-white mb-4 leading-[0.9] uppercase drop-shadow-2xl" style={{ display: 'none' }}>
                  {activeGame.title}
                </h1>
                <p className="text-white/80 text-base leading-relaxed mb-8 drop-shadow-md">
                  {activeGame.description}
                </p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={handlePlay}
                    className="group relative flex items-center justify-center h-12 px-8 rounded-full bg-white text-black font-semibold tracking-wide hover:bg-white/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                  >
                    <Play className="w-4 h-4 mr-2 fill-current" /> PLAY
                  </button>
                  <button
                    onClick={() => setIsFavorited(!isFavorited)}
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
          <div className="flex items-center justify-end gap-2 h-12">
            <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-full pl-3 pr-2 py-1.5 flex items-center gap-2 shadow-xl">
              <Star className="w-3.5 h-3.5 text-white/50" />
              <div className="w-px h-4 bg-white/20 mx-1" />
              <div className="flex -space-x-1">
                {PINNED_GAMES.map(game => (
                  <button
                    key={game.id}
                    onClick={() => handleSelect(game)}
                    className="w-8 h-8 rounded-full overflow-hidden border-2 border-black/80 hover:scale-110 hover:z-10 transition-transform relative"
                  >
                    <img src={game.coverUrl} className="w-full h-full object-cover" alt={game.title}
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = game.heroUrl; }}
                    />
                  </button>
                ))}
              </div>
              <div className="w-px h-4 bg-white/20 mx-1" />
              <button className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                <ArrowUpRight className="w-4 h-4 text-white/70" />
              </button>
            </div>

            <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-full pl-1.5 pr-3 py-1.5 flex items-center gap-2.5 shadow-xl cursor-pointer hover:bg-black/80 transition-colors">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ backgroundColor: USER.avatarColor }}>
                WP
              </div>
              <div className="flex flex-col">
                <span className="text-white text-[13px] font-medium leading-none mb-1 whitespace-nowrap">{USER.name}</span>
                <span className={`text-[10px] leading-none flex items-center gap-2 whitespace-nowrap ${sessionUrgent ? 'text-red-400' : 'text-white/50'}`}>
                  <span className="font-mono">{sessionLabel}</span>
                  <span className="text-white/25">·</span>
                  <span>PC 1</span>
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-white/40 shrink-0" />
            </div>
          </div>

          {/* Ad carousel — 4:5 */}
          <div className="relative w-full rounded-2xl overflow-hidden border border-white/10 shadow-xl shrink-0" style={{ aspectRatio: '4/5' }}>
            <AnimatePresence mode="wait">
              {SPONSORED_ADS.map((ad, i) => i === activeAdIdx && (
                <motion.div
                  key={ad.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <img
                    src={ad.imageUrl}
                    alt={ad.title}
                    className="w-full h-full object-cover bg-[#1a1c22]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/15 backdrop-blur-md border border-white/20 text-white/70 text-[9px] font-semibold uppercase tracking-widest px-2 py-1 rounded-full">
                      Sponsored
                    </span>
                  </div>
                  <div className={`absolute top-3 right-3 w-8 h-8 rounded-full ${ad.badgeColor} backdrop-blur-md border border-white/20 flex items-center justify-center`}>
                    <span className="text-white text-[9px] font-black tracking-tight">{ad.brand}</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white/50 text-[10px] uppercase tracking-widest mb-1">{ad.eyebrow}</p>
                    <h3 className="text-white text-[17px] font-bold leading-tight mb-1">{ad.title}</h3>
                    <p className="text-white/60 text-[11px] leading-snug mb-3">{ad.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-white font-semibold text-[15px]">{ad.price}</span>
                      <button className="bg-white text-black text-[11px] font-bold px-4 py-1.5 rounded-full hover:bg-white/90 transition-colors active:scale-95">
                        {ad.cta}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {/* Dot indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {SPONSORED_ADS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveAdIdx(i)}
                  className={`rounded-full transition-all duration-300 ${i === activeAdIdx ? 'w-4 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'}`}
                />
              ))}
            </div>
          </div>

          {/* Game list */}
          <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-2 no-scrollbar pb-4">
            {SIDEBAR_GAMES.map((game, idx) => (
              <React.Fragment key={game.id}>
                <button
                  onClick={() => handleSelect(game)}
                  className={`group flex items-center gap-4 p-3 rounded-2xl transition-all duration-300 text-left border ${
                    activeGame.id === game.id
                      ? 'bg-white/10 border-white/20 shadow-[0_4px_20px_rgba(0,0,0,0.5)] scale-[1.02]'
                      : 'bg-[#0d0f14]/80 backdrop-blur-md border-white/5 hover:bg-white/5'
                  }`}
                >
                  <img
                    src={game.coverUrl}
                    className="w-[52px] h-[52px] rounded-xl object-cover shadow-md group-hover:shadow-xl transition-shadow shrink-0"
                    alt={game.title}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = game.heroUrl; }}
                  />
                  <div className="flex-1 overflow-hidden">
                    <div className="mb-1.5">
                      <span className={`inline-flex px-2 py-0.5 rounded-[6px] text-[10px] font-bold uppercase tracking-wider border leading-none ${getBadgeStyle(game.badge)}`}>
                        {game.badge}
                      </span>
                    </div>
                    <h3 className={`font-sans font-medium text-[15px] truncate transition-colors ${activeGame.id === game.id ? 'text-white' : 'text-white/80 group-hover:text-white'}`}>
                      {game.title}
                    </h3>
                  </div>
                </button>

                {/* Sponsored / demo ad cards */}
                {SPONSORED_ADS.filter(ad => ad.afterIdx === idx).map(ad => (
                  <div
                    key={ad.id}
                    className="relative w-full rounded-2xl overflow-hidden border border-white/10 shadow-xl cursor-pointer group"
                    style={{ aspectRatio: '4/5' }}
                  >
                    {/* Background product/poster image */}
                    <img
                      src={ad.imageUrl}
                      alt={ad.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 bg-[#1a1c22]"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = '0'; }}
                    />
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

                    {/* Sponsored badge — top left */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="bg-white/15 backdrop-blur-md border border-white/20 text-white/70 text-[9px] font-semibold uppercase tracking-widest px-2 py-1 rounded-full">
                        Sponsored
                      </span>
                    </div>

                    {/* Brand logo area — top right */}
                    <div className={`absolute top-3 right-3 w-8 h-8 rounded-full ${ad.badgeColor} backdrop-blur-md border border-white/20 flex items-center justify-center`}>
                      <span className="text-white text-[9px] font-black tracking-tight">{ad.brand}</span>
                    </div>

                    {/* Bottom content */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-white/50 text-[10px] uppercase tracking-widest mb-1">{ad.eyebrow}</p>
                      <h3 className="text-white text-[17px] font-bold leading-tight mb-1">{ad.title}</h3>
                      <p className="text-white/60 text-[11px] leading-snug mb-3">{ad.desc}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-white font-semibold text-[15px]">{ad.price}</span>
                        <button className="bg-white text-black text-[11px] font-bold px-4 py-1.5 rounded-full hover:bg-white/90 transition-colors active:scale-95">
                          {ad.cta}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </React.Fragment>
            ))}

            <button
              onClick={() => setShowDiscover(true)}
              className="mt-2 w-full h-14 rounded-2xl border border-white/10 bg-[#0d0f14]/60 backdrop-blur-md text-white/70 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-center text-sm font-medium group"
            >
              DISCOVER MORE <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* FAR RIGHT SIDEBAR (Friends) */}
        <div className="w-12 h-full flex flex-col z-30 shrink-0">
          <div className="h-12 flex items-center justify-center mb-6 shrink-0">
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-colors">
              <Users className="w-5 h-5" />
            </button>
          </div>
          <div className="bg-[#0d0f14]/80 backdrop-blur-xl border border-white/10 rounded-full w-12 py-4 flex flex-col items-center gap-4 shadow-xl">
            {FRIENDS.map(friend => (
              <Tooltip key={friend.name}>
                <TooltipTrigger asChild>
                  <div className="relative cursor-pointer group">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[13px] font-bold shadow-sm group-hover:ring-2 ring-white/50 transition-all shrink-0"
                      style={{ backgroundColor: friend.avatarColor }}
                    >
                      {friend.name.charAt(0)}
                    </div>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-black z-10 ${
                      friend.status === 'online' ? 'bg-emerald-500' :
                      friend.status === 'away' ? 'bg-amber-500' : 'bg-gray-500'
                    }`} />
                  </div>
                </TooltipTrigger>
                <TooltipContent side="left" sideOffset={12} className="bg-black/90 border-white/10 text-white rounded-xl py-2 px-3">
                  <p className="font-semibold text-sm">{friend.name}</p>
                  {friend.game && <p className="text-xs text-white/70 mt-0.5">Playing <span className="text-white">{friend.game}</span></p>}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>

      </div>

      {/* --- PAGES --- */}
      <AnimatePresence>
        {activePage === 'games' && (
          <GamesPage
            key="games"
            onBack={() => setActivePage('home')}
            onSelectGame={(game) => { handleSelect(GAMES.find(g => g.id === game.id) ?? GAMES[0]); setActivePage('home'); }}
            onNavigate={setActivePage}
          />
        )}
        {activePage === 'apps' && (
          <AppsPage
            key="apps"
            onBack={() => setActivePage('home')}
            onNavigate={setActivePage}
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

      {/* --- MODALS --- */}
      <AnimatePresence>
        {showDiscover && (
          <DiscoverModal
            key="discover"
            onClose={() => setShowDiscover(false)}
            onSelect={handleSelect}
          />
        )}
        {showSettings && (
          <SettingsModal
            key="settings"
            onClose={() => setShowSettings(false)}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
