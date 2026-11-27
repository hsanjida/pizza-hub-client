"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Truck,
  Clock,
  DollarSign,
  Leaf,
  ChefHat,
  ShoppingBag,
  Star,
  Flame,
  Sparkles,
} from "lucide-react";
import api from "@/lib/api";
import { MenuItem } from "@/types";
import MenuItemCard from "@/components/menu/MenuItemCard";

const categories = [
  { name: "Classic Pizzas", icon: "🍕", tint: "bg-red-50 dark:bg-red-950/40 border-red-100 dark:border-red-900/40", description: "Timeless favorites" },
  { name: "Vegetarian Pizzas", icon: "🥬", tint: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-900/40", description: "Fresh & healthy" },
  { name: "Meat Lovers", icon: "🥩", tint: "bg-orange-50 dark:bg-orange-950/40 border-orange-100 dark:border-orange-900/40", description: "Protein-packed" },
  { name: "Specialty / Gourmet Pizzas", icon: "👨‍🍳", tint: "bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/40", description: "Chef's signatures" },
  { name: "Sides & Appetizers", icon: "🍟", tint: "bg-yellow-50 dark:bg-yellow-950/40 border-yellow-100 dark:border-yellow-900/40", description: "Perfect starters" },
  { name: "Beverages & Desserts", icon: "🥤", tint: "bg-sky-50 dark:bg-sky-950/40 border-sky-100 dark:border-sky-900/40", description: "Drinks & sweets" },
];

const marqueeItems = [
  "WOOD-FIRED CRUST",
  "SAN MARZANO TOMATOES",
  "FRESH MOZZARELLA",
  "30-MIN DELIVERY",
  "LOCAL ARTISAN SHOPS",
  "HAND-STRETCHED DOUGH",
];

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55 },
};

export default function HomePage() {
  const [featuredItems, setFeaturedItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get("/menu-items/featured");
        if (data.success) setFeaturedItems(data.items);
      } catch (error) {
        console.error("Failed to fetch featured items:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Editorial Split Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 space-y-7"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 dark:bg-red-950/50 border border-red-200/80 dark:border-red-900/60 text-red-700 dark:text-red-300 text-xs font-bold uppercase tracking-wider">
                <Flame className="h-3.5 w-3.5 text-red-600" />
                <span>Artisanal &amp; Wood-Fired Delivery</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-stone-900 dark:text-white leading-[1.08]">
                Hot &amp; Fresh Pizza{" "}
                <span className="text-red-600 italic font-extrabold">Delivered</span>{" "}
                to Your Door
              </h1>

              <p className="text-base sm:text-lg text-stone-600 dark:text-stone-400 leading-relaxed max-w-xl">
                Discover local artisan pizza shops, explore handcrafted menus, and order mouthwatering slices. From classic Margherita to bold gourmet creations — baked fresh to order.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/browse-menu"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-7 py-4 rounded-full font-bold text-base transition-all shadow-lg shadow-red-600/20 hover:shadow-xl hover:-translate-y-0.5"
                >
                  <span>Explore Pizza Menu</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/sign-up"
                  className="inline-flex items-center gap-2 bg-white dark:bg-[#1E1A17] hover:bg-stone-50 dark:hover:bg-stone-800 text-stone-900 dark:text-white px-7 py-4 rounded-full font-bold text-base border border-stone-200 dark:border-stone-700 transition-all"
                >
                  <span>Join as Vendor</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-stone-200/80 dark:border-stone-800 max-w-md">
                <div>
                  <p className="text-2xl font-black text-stone-900 dark:text-white">50+</p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">Local Pizzerias</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-stone-900 dark:text-white">30 min</p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">Avg. Delivery</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-stone-900 dark:text-white flex items-center gap-1">
                    4.9 <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">Customer Rating</p>
                </div>
              </div>
            </motion.div>

            {/* Right Visual Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-red-600 via-orange-600 to-amber-600 p-2 shadow-2xl">
                <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden bg-[#1C1613]">
                  <img
                    src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80"
                    alt="Freshly baked artisan pizza"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Bottom Caption inside image */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-amber-300 font-bold">Signature Craft</span>
                      <p className="text-lg font-bold">Neapolitan Wood-Fired</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold">
                      Fresh Daily
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Badge Top-Right */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-3 absolute -top-5 -right-4 bg-white dark:bg-[#1E1A17] px-4 py-3 rounded-2xl shadow-xl border border-stone-200/80 dark:border-stone-800"
              >
                <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center text-amber-600">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-900 dark:text-white">Oven-Hot Guarantee</p>
                  <p className="text-[11px] text-stone-500">Tracked live to your door</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dark Espresso Marquee Ticker */}
      <div className="bg-[#1C1613] text-[#FBF7F0] py-4 border-y border-stone-800 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((text, idx) => (
            <div key={idx} className="flex items-center gap-8 shrink-0">
              <span className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">{text}</span>
              <span className="text-red-500 text-lg">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Menu Items */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeInUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2 block">
                Chef&apos;s Selection
              </span>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-stone-900 dark:text-white">
                Featured Menu Items
              </h2>
              <p className="text-stone-600 dark:text-stone-400 mt-2 max-w-xl">
                Hand-picked favorites from our top-rated local restaurants. Fresh, delicious, and ready for delivery.
              </p>
            </div>
            <Link
              href="/browse-menu"
              className="inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700 bg-red-50 dark:bg-red-950/40 px-5 py-2.5 rounded-full transition-colors self-start md:self-auto"
            >
              <span>View All Menu Items</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-[#1E1A17] rounded-2xl h-96 animate-pulse border border-stone-200 dark:border-stone-800" />
              ))}
            </div>
          ) : featuredItems.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-[#1E1A17] rounded-3xl border border-stone-200 dark:border-stone-800">
              <p className="text-4xl mb-3">🍕</p>
              <h3 className="text-lg font-bold text-stone-900 dark:text-white">Menu items are baking!</h3>
              <p className="text-sm text-stone-500 mt-1 mb-6">Explore our full menu catalog to see all available dishes.</p>
              <Link
                href="/browse-menu"
                className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold"
              >
                Browse Menu <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredItems.map((item, idx) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                >
                  <MenuItemCard item={item} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Pizza Categories */}
      <section className="py-20 bg-[#F3EDE2]/70 dark:bg-[#1A1613] border-y border-stone-200/70 dark:border-stone-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2 block">
              Curated Cravings
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-stone-900 dark:text-white mb-3">
              Pizza Categories
            </h2>
            <p className="text-stone-600 dark:text-stone-400">Explore our diverse range of freshly crafted categories</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  href={`/browse-menu?category=${encodeURIComponent(cat.name)}`}
                  className={`${cat.tint} border rounded-2xl p-6 text-center hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 block h-full flex flex-col items-center justify-center`}
                >
                  <span className="text-4xl block mb-3">{cat.icon}</span>
                  <h3 className="font-bold text-stone-900 dark:text-stone-100 text-sm leading-snug">{cat.name}</h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">{cat.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose PizzaHub */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2 block">
              Our Promise
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-stone-900 dark:text-white mb-3">
              Why Choose PizzaHub?
            </h2>
            <p className="text-stone-600 dark:text-stone-400 max-w-2xl mx-auto">
              Crafted with passion, delivered with speed. Here is what sets every PizzaHub order apart.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: "01", icon: Leaf, title: "Fresh Ingredients", desc: "We partner with pizzerias using locally-sourced produce, aged cheeses, and hand-stretched dough.", color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" },
              { num: "02", icon: Truck, title: "Fast Delivery", desc: "Get your pizza delivered piping hot. Our local delivery network ensures rapid, reliable service.", color: "text-sky-600 bg-sky-50 dark:bg-sky-950/40" },
              { num: "03", icon: DollarSign, title: "Best Prices", desc: "Enjoy transparent pricing and exclusive local vendor deals without hidden surprises.", color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40" },
              { num: "04", icon: Star, title: "Top Quality", desc: "Every restaurant on our platform is vetted for authentic taste, quality, and hygiene.", color: "text-red-600 bg-red-50 dark:bg-red-950/40" },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white dark:bg-[#1E1A17] rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-stone-200/80 dark:border-stone-800 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-black tracking-widest text-stone-300 dark:text-stone-700">{item.num}</span>
                </div>
                <h3 className="font-bold text-lg text-stone-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Espresso Showcase: How PizzaHub Works */}
      <section className="py-20 md:py-24 bg-[#1C1613] text-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400 mb-2 block">
              Simple Ordering
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white mb-3">
              How PizzaHub Works
            </h2>
            <p className="text-stone-400 max-w-xl mx-auto">
              From oven to doorstep in three effortless steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", icon: ShoppingBag, title: "Browse Menu", desc: "Explore curated pizza options from local artisan shops. Filter by category, price, or neighborhood." },
              { step: "02", icon: ChefHat, title: "Place Your Order", desc: "Select your favorite dish, pick your delivery date and address, and add any special instructions." },
              { step: "03", icon: Clock, title: "Track & Enjoy", desc: "Follow real-time order updates from kitchen acceptance straight to your doorstep." },
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="bg-[#251E1A] rounded-2xl p-8 border border-stone-800 hover:border-red-500/50 transition-colors relative"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/30">
                    <item.icon className="h-7 w-7 text-white" />
                  </div>
                  <span className="text-3xl font-black text-stone-700">{item.step}</span>
                </div>
                <h3 className="font-bold text-xl text-white mb-3">{item.title}</h3>
                <p className="text-sm text-stone-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA Strip */}
          <div className="mt-14 p-8 md:p-10 rounded-3xl bg-gradient-to-r from-red-600 to-orange-600 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-white">Ready for a hot slice?</h3>
              <p className="text-red-100 mt-1 text-sm md:text-base">Browse our live menu and order from top-rated pizzerias near you.</p>
            </div>
            <Link
              href="/browse-menu"
              className="inline-flex items-center gap-2 bg-white text-red-600 hover:bg-stone-100 px-7 py-3.5 rounded-full font-bold text-sm md:text-base transition-all shadow-lg shrink-0"
            >
              <span>Order Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
