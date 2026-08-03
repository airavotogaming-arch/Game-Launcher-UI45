import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Star, 
  ChevronDown, 
  ChevronRight, 
  LayoutGrid, 
  List, 
  Columns, 
  MessageSquare, 
  Users, 
  ArrowUpRight,
  Settings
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
    id: 3,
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
    id: 4,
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
    id: 5,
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
    id: 6,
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
];

const PINNED_GAMES = GAMES.slice(0, 4);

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
    case 'Promoted': return 'border-purple-500/40 text-purple-300 bg-purple-500/10';
    case 'Trending': return 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10';
    default: return 'border-white/20 text-white/70 bg-white/5';
  }
}

// --- COMPONENTS ---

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

function Launcher() {
  const [activeGame, setActiveGame] = useState(GAMES[0]);
  const [isFavorited, setIsFavorited] = useState(false);
  const { toast } = useToast();

  const handlePlay = () => {
    toast({
      title: "Launching game...",
      description: `Starting ${activeGame.title}. Please wait.`,
    });
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0d0f14] isolate">
      
      {/* --- BACKGROUND HERO (video + image fallback) --- */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeGame.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <video
            key={activeGame.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover object-top"
            poster={activeGame.heroUrl}
            onError={(e) => { (e.currentTarget as HTMLVideoElement).style.display = 'none'; }}
          >
            <source src={activeGame.videoUrl} type="video/webm" />
          </video>
          {/* Fallback image shown behind video while it loads */}
          <img
            src={activeGame.heroUrl}
            className="absolute inset-0 w-full h-full object-cover object-top -z-10"
            alt={activeGame.title}
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradients to fade left and bottom, blending into right side */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-black/80 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f14]/95 via-black/20 to-transparent pointer-events-none" />
      
      {/* --- MAIN LAYOUT GRID --- */}
      <div className="absolute inset-0 flex p-6 gap-6">
        
        {/* LEFT SIDEBAR */}
        <div className="flex flex-col justify-between w-12 h-full z-20 shrink-0">
          <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform group">
             <div className="flex gap-1">
               <div className="w-2.5 h-2.5 rounded-full bg-black group-hover:bg-purple-600 transition-colors" />
               <div className="w-2.5 h-2.5 rounded-full bg-black group-hover:bg-purple-600 transition-colors" />
             </div>
          </button>

          <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-full py-5 flex flex-col items-center gap-6 shadow-xl">
            <button className="text-white hover:text-white transition-colors hover:scale-110">
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button className="text-white/40 hover:text-white transition-colors hover:scale-110">
              <List className="w-5 h-5" />
            </button>
            <button className="text-white/40 hover:text-white transition-colors hover:scale-110">
              <Columns className="w-5 h-5" />
            </button>
          </div>

          <button className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors shadow-xl group">
            <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
          </button>
        </div>

        {/* CENTER CONTENT */}
        <div className="flex-1 flex flex-col justify-between h-full relative z-20">
          <div className="mt-2 ml-4">
             <AnimatePresence mode="wait">
               <motion.div
                 key={activeGame.id + "-badge"}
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
                 key={activeGame.id + "-text"}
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
                 <h1 className="font-display text-[5rem] sm:text-[6rem] font-bold tracking-tight text-white mb-4 leading-[0.9] uppercase drop-shadow-2xl" style={{display:'none'}}>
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
                      <Star className={`w-4 h-4 mr-2 transition-all ${isFavorited ? 'fill-yellow-400 text-yellow-400' : 'text-white'}`} /> 
                      {isFavorited ? 'FAVORITED' : 'ADD TO FAVORITE'}
                   </button>
                 </div>
               </motion.div>
             </AnimatePresence>
          </div>

          {/* Bottom Down Arrow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 mb-2">
             <button className="w-10 h-10 rounded-full border border-white/20 bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors">
                <ChevronDown className="w-5 h-5" />
             </button>
          </div>
        </div>

        {/* RIGHT PANEL (Top Bar & Game List) */}
        <div className="w-[340px] flex flex-col gap-6 z-30 shrink-0">
          
          {/* Top Floating Bar */}
          <div className="flex items-center justify-end gap-3 h-12">
             
             {/* Pinned Games */}
             <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-full pl-3 pr-2 py-1.5 flex items-center gap-2 shadow-xl">
                <Star className="w-3.5 h-3.5 text-white/50" />
                <div className="w-px h-4 bg-white/20 mx-1" />
                <div className="flex -space-x-1">
                  {PINNED_GAMES.map(game => (
                    <button 
                      key={game.id} 
                      onClick={() => setActiveGame(game)}
                      className="w-8 h-8 rounded-full overflow-hidden border-2 border-black/80 hover:scale-110 hover:z-10 transition-transform relative"
                    >
                      <img src={game.coverUrl} className="w-full h-full object-cover" alt={game.title} />
                    </button>
                  ))}
                </div>
                <div className="w-px h-4 bg-white/20 mx-1" />
                <button className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-4 h-4 text-white/70" />
                </button>
             </div>

             {/* User Profile */}
             <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-full pl-1.5 pr-4 py-1.5 flex items-center gap-3 shadow-xl cursor-pointer hover:bg-black/80 transition-colors">
                <div 
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ backgroundColor: USER.avatarColor }}
                >
                  WP
                </div>
                <div className="flex flex-col">
                  <span className="text-white text-[13px] font-medium leading-none mb-1 whitespace-nowrap">{USER.name}</span>
                  <span className="text-white/50 text-[10px] leading-none flex items-center gap-1.5 whitespace-nowrap">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" /> {USER.clan}
                  </span>
                </div>
             </div>

          </div>

          {/* Game List Container */}
          <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-2 no-scrollbar mask-image-bottom pb-4">
             {GAMES.map(game => {
               const isActive = activeGame.id === game.id;
               return (
                 <button
                   key={game.id}
                   onClick={() => setActiveGame(game)}
                   className={`group flex items-center gap-4 p-3 rounded-2xl transition-all duration-300 text-left border ${
                     isActive 
                       ? "bg-white/10 border-white/20 shadow-[0_4px_20px_rgba(0,0,0,0.5)] scale-[1.02]" 
                       : "bg-[#0d0f14]/80 backdrop-blur-md border-white/5 hover:bg-white/5"
                   }`}
                 >
                   <img 
                     src={game.coverUrl} 
                     className="w-[52px] h-[52px] rounded-xl object-cover shadow-md group-hover:shadow-xl transition-shadow shrink-0" 
                     alt={game.title}
                   />
                   <div className="flex-1 overflow-hidden">
                     <div className="mb-1.5">
                       <span className={`inline-flex px-2 py-0.5 rounded-[6px] text-[10px] font-bold uppercase tracking-wider border leading-none ${getBadgeStyle(game.badge)}`}>
                         {game.badge}
                       </span>
                     </div>
                     <h3 className={`font-sans font-medium text-[15px] truncate transition-colors ${isActive ? 'text-white' : 'text-white/80 group-hover:text-white'}`}>
                       {game.title}
                     </h3>
                   </div>
                 </button>
               );
             })}
             
             <button className="mt-2 w-full h-14 rounded-2xl border border-white/10 bg-[#0d0f14]/60 backdrop-blur-md text-white/70 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-center text-sm font-medium">
                DISCOVER MORE <ChevronRight className="w-4 h-4 ml-1" />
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

    </div>
  );
}
