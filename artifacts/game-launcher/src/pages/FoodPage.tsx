import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Search, Gamepad2, UtensilsCrossed, AppWindow, Settings,
  Star, X, Clock, ShoppingBag, Flame,
} from 'lucide-react';

interface FoodItem {
  id: number;
  name: string;
  restaurant: string;
  category: string;
  price: string;
  rating: number;
  time: string;
  badge?: string;
  imageUrl: string;
  heroUrl: string;
  desc: string;
  tags: string[];
}

const FOOD_ITEMS: FoodItem[] = [
  {
    id: 1,
    name: "Margherita Pizza",
    restaurant: "Napoli's Kitchen",
    category: "Pizza",
    price: "$14.99",
    rating: 4.8,
    time: "25–35 min",
    badge: "Popular",
    imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
    heroUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1200&q=80",
    desc: "Classic Neapolitan pizza with fresh mozzarella, San Marzano tomatoes, and hand-torn basil on a thin, blistered crust straight from a wood-fired oven.",
    tags: ["Vegetarian", "Italian", "Classic"],
  },
  {
    id: 2,
    name: "Smash Burger",
    restaurant: "Grind House",
    category: "Burgers",
    price: "$12.49",
    rating: 4.7,
    time: "20–30 min",
    badge: "Popular",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
    heroUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=80",
    desc: "Double smash patties with American cheese, caramelised onions, house pickles, and secret sauce in a toasted brioche bun.",
    tags: ["Beef", "American", "Comfort"],
  },
  {
    id: 3,
    name: "Salmon Nigiri Set",
    restaurant: "Sakura Sushi",
    category: "Sushi",
    price: "$22.99",
    rating: 4.9,
    time: "30–40 min",
    badge: "Chef's Pick",
    imageUrl: "https://images.unsplash.com/photo-1617196034738-26c5f7c977ce?w=600&q=80",
    heroUrl: "https://images.unsplash.com/photo-1617196034738-26c5f7c977ce?w=1200&q=80",
    desc: "Eight pieces of premium sashimi-grade salmon pressed over hand-seasoned sushi rice, served with pickled ginger and house wasabi.",
    tags: ["Japanese", "Healthy", "Seafood"],
  },
  {
    id: 4,
    name: "Tonkotsu Ramen",
    restaurant: "Bōru Noodle Bar",
    category: "Asian",
    price: "$16.99",
    rating: 4.8,
    time: "30–40 min",
    badge: "Popular",
    imageUrl: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80",
    heroUrl: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=1200&q=80",
    desc: "Rich pork bone broth simmered for 18 hours, topped with chashu pork belly, soft-boiled egg, nori, bamboo shoots, and spring onion.",
    tags: ["Japanese", "Noodles", "Comfort"],
  },
  {
    id: 5,
    name: "Cacio e Pepe",
    restaurant: "La Cucina Romana",
    category: "Italian",
    price: "$18.49",
    rating: 4.7,
    time: "25–35 min",
    badge: "Chef's Pick",
    imageUrl: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=600&q=80",
    heroUrl: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=1200&q=80",
    desc: "Handmade tonnarelli pasta tossed in a silky emulsion of aged Pecorino Romano and Grana Padano with cracked black pepper.",
    tags: ["Vegetarian", "Italian", "Pasta"],
  },
  {
    id: 6,
    name: "Street Tacos Al Pastor",
    restaurant: "Taquería El Sol",
    category: "Fast Food",
    price: "$10.99",
    rating: 4.6,
    time: "15–25 min",
    badge: "Hot Deal",
    imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80",
    heroUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200&q=80",
    desc: "Three corn tortillas loaded with slow-roasted pork al pastor, pineapple salsa, white onion, cilantro, and a squeeze of lime.",
    tags: ["Mexican", "Pork", "Street Food"],
  },
  {
    id: 7,
    name: "Ribeye Steak",
    restaurant: "The Cut Steakhouse",
    category: "Steakhouse",
    price: "$38.99",
    rating: 4.9,
    time: "35–45 min",
    badge: "Chef's Pick",
    imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
    heroUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&q=80",
    desc: "300g dry-aged USDA Prime ribeye seared on cast iron, finished with herb butter, served with truffle fries and chimichurri.",
    tags: ["Beef", "Premium", "Grilled"],
  },
  {
    id: 8,
    name: "Acai Power Bowl",
    restaurant: "The Green Bowl",
    category: "Healthy",
    price: "$13.49",
    rating: 4.5,
    time: "10–20 min",
    badge: "New",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
    heroUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&q=80",
    desc: "Thick-blended organic acai base topped with granola, banana slices, fresh berries, coconut flakes, and a drizzle of raw honey.",
    tags: ["Vegan", "Healthy", "Breakfast"],
  },
  {
    id: 9,
    name: "Mango Soft Serve",
    restaurant: "Chill Station",
    category: "Desserts",
    price: "$7.99",
    rating: 4.7,
    time: "10–15 min",
    badge: "Hot Deal",
    imageUrl: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=80",
    heroUrl: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=1200&q=80",
    desc: "Freshly churned mango soft-serve made from Alphonso mangoes, twisted in a waffle cone with a dusting of chilli salt and tajín.",
    tags: ["Vegetarian", "Cold", "Sweet"],
  },
  {
    id: 10,
    name: "Buttermilk Pancakes",
    restaurant: "Morning Rush Diner",
    category: "Fast Food",
    price: "$11.99",
    rating: 4.6,
    time: "20–25 min",
    badge: "Popular",
    imageUrl: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
    heroUrl: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&q=80",
    desc: "Stack of three fluffy buttermilk pancakes with whipped maple butter, fresh berry compote, and warm Vermont maple syrup.",
    tags: ["American", "Breakfast", "Classic"],
  },
  {
    id: 11,
    name: "Pad Thai",
    restaurant: "Bangkok Street",
    category: "Asian",
    price: "$15.49",
    rating: 4.5,
    time: "20–30 min",
    badge: "New",
    imageUrl: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80",
    heroUrl: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=1200&q=80",
    desc: "Wok-tossed rice noodles with tiger prawns, tofu, egg, bean sprouts, and green onion in tangy tamarind sauce, topped with crushed peanuts.",
    tags: ["Thai", "Noodles", "Seafood"],
  },
  {
    id: 12,
    name: "Quattro Formaggi",
    restaurant: "Forno Vero",
    category: "Pizza",
    price: "$17.99",
    rating: 4.8,
    time: "25–35 min",
    badge: "Chef's Pick",
    imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
    heroUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&q=80",
    desc: "A decadent white pizza layered with mozzarella, gorgonzola, fontina, and aged parmigiano on a honey-drizzled, rosemary-scented base.",
    tags: ["Vegetarian", "Italian", "Cheese"],
  },
];

const CATEGORIES = ['All', 'Pizza', 'Burgers', 'Sushi', 'Asian', 'Italian', 'Fast Food', 'Steakhouse', 'Healthy', 'Desserts'];

function getBadgeStyle(badge: string) {
  switch (badge) {
    case 'Popular':    return 'border-amber-500/40 text-amber-300 bg-amber-500/10';
    case 'New':        return 'border-blue-500/40 text-blue-300 bg-blue-500/10';
    case "Chef's Pick":return 'border-purple-500/40 text-purple-300 bg-purple-500/10';
    case 'Hot Deal':   return 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10';
    default:           return 'border-white/20 text-white/70 bg-white/5';
  }
}

// --- FOOD DETAIL POPUP ---
function FoodDetailModal({ item, onClose }: { item: FoodItem; onClose: () => void }) {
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
        {/* Hero image */}
        <div className="relative h-72 shrink-0 overflow-hidden">
          <img
            src={item.heroUrl}
            alt={item.name}
            className="w-full h-full object-cover"
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = item.imageUrl; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f14] via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-all"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Badge */}
          {item.badge && (
            <div className="absolute top-5 left-5">
              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getBadgeStyle(item.badge)}`}>
                {item.badge === 'Hot Deal' && <Flame className="w-3 h-3" />}
                {item.badge}
              </span>
            </div>
          )}

          {/* Title over hero */}
          <div className="absolute bottom-6 left-8">
            <p className="text-white/50 text-xs uppercase tracking-widest mb-1">{item.restaurant}</p>
            <h2 className="text-4xl font-bold text-white tracking-tight drop-shadow-lg">{item.name}</h2>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar">
          {/* Meta row */}
          <div className="flex items-center gap-6 mb-6 pb-6 border-b border-white/8">
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-white font-semibold text-sm">{item.rating}</span>
              <span className="text-white/30 text-xs">rating</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/50">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{item.time}</span>
            </div>
            <div className="ml-auto">
              <span className="text-3xl font-bold text-white">{item.price}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-white/70 text-base leading-relaxed mb-6">{item.desc}</p>

          {/* Tags */}
          <div className="flex gap-2 flex-wrap mb-8">
            {item.tags.map(tag => (
              <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 text-xs">
                {tag}
              </span>
            ))}
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 text-xs">
              {item.category}
            </span>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <button className="group flex items-center gap-2 h-12 px-8 rounded-full bg-orange-500 hover:bg-orange-400 text-white font-semibold tracking-wide transition-all hover:scale-105 active:scale-95 shadow-[0_0_24px_rgba(249,115,22,0.4)]">
              <ShoppingBag className="w-4 h-4" />
              ORDER NOW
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

export default function FoodPage({ onBack, onNavigate }: Props) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filtered = FOOD_ITEMS.filter(f => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.restaurant.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || f.category === activeCategory;
    return matchSearch && matchCat;
  });

  const featured = FOOD_ITEMS.filter(f => f.badge === 'Popular' || f.badge === "Chef's Pick").slice(0, 3);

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
            className="w-10 h-10 flex items-center justify-center text-orange-400 transition-colors"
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
              <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Delivery &amp; Pickup</p>
              <h1 className="text-4xl font-bold text-white tracking-tight">Food</h1>
            </div>
            <span className="text-white/30 text-sm">{filtered.length} items</span>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search dishes or restaurants…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-white placeholder-white/25 text-sm outline-none focus:border-orange-500/50 focus:bg-white/8 transition-all"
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
                    ? 'bg-orange-600/40 border-orange-500/60 text-orange-200'
                    : 'bg-white/5 border-white/8 text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          {/* Featured strip — shown only when not filtering */}
          {activeCategory === 'All' && !search && (
            <div className="px-10 pt-8 pb-6 border-b border-white/5">
              <h2 className="text-white/50 text-xs uppercase tracking-widest mb-4">Trending Today</h2>
              <div className="flex gap-4">
                {featured.map((item, i) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    onClick={() => setSelectedItem(item)}
                    className="group relative flex-1 max-w-[280px] h-36 rounded-2xl overflow-hidden border border-white/8 hover:border-white/25 transition-all hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(0,0,0,0.7)] text-left"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      {item.badge && (
                        <span className={`inline-flex px-1.5 py-0.5 rounded-[4px] text-[9px] font-bold uppercase tracking-wider border leading-none mb-1.5 ${getBadgeStyle(item.badge)}`}>
                          {item.badge}
                        </span>
                      )}
                      <p className="text-white text-sm font-semibold leading-tight truncate">{item.name}</p>
                      <p className="text-white/50 text-[11px] truncate">{item.restaurant}</p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* All items grid */}
          <div className="px-10 py-8">
            {!search && activeCategory === 'All' && (
              <h2 className="text-white/50 text-xs uppercase tracking-widest mb-5">All Items</h2>
            )}
            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? (
                <motion.div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filtered.map((item, i) => (
                    <motion.button
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: i * 0.03, duration: 0.2 }}
                      onClick={() => setSelectedItem(item)}
                      onMouseEnter={() => setHoveredId(item.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="group relative rounded-2xl overflow-hidden border border-white/8 hover:border-white/25 transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.7)] hover:scale-[1.03] text-left"
                    >
                      {/* Image */}
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />

                        {/* Order overlay */}
                        <AnimatePresence>
                          {hoveredId === item.id && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="absolute inset-0 flex items-center justify-center bg-black/20"
                            >
                              <div className="w-12 h-12 rounded-full bg-orange-500/80 backdrop-blur-sm border border-orange-400/50 flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.5)]">
                                <ShoppingBag className="w-5 h-5 text-white" />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Badge */}
                        {item.badge && (
                          <div className="absolute top-2.5 left-2.5">
                            <span className={`inline-flex px-1.5 py-0.5 rounded-[4px] text-[9px] font-bold uppercase tracking-wider border leading-none ${getBadgeStyle(item.badge)}`}>
                              {item.badge}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="p-3 bg-[#13151c]">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <p className="text-white text-sm font-semibold leading-tight truncate">{item.name}</p>
                          <span className="text-white font-bold text-sm shrink-0">{item.price}</span>
                        </div>
                        <p className="text-white/40 text-[11px] truncate mb-2">{item.restaurant}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                            <span className="text-amber-400 text-[11px] font-medium">{item.rating}</span>
                          </div>
                          <div className="flex items-center gap-1 text-white/30">
                            <Clock className="w-3 h-3" />
                            <span className="text-[10px]">{item.time}</span>
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-white/20">
                  <UtensilsCrossed className="w-12 h-12 mb-4" />
                  <p className="text-base">No items found</p>
                  <button onClick={() => { setSearch(''); setActiveCategory('All'); }} className="mt-3 text-orange-400 text-sm hover:underline">
                    Clear filters
                  </button>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Detail popup */}
      <AnimatePresence>
        {selectedItem && (
          <FoodDetailModal
            key={selectedItem.id}
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
