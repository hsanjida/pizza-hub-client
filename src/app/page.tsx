"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Truck, Clock, DollarSign, Leaf, ChefHat, ShoppingBag, Star } from "lucide-react";
import api from "@/lib/api";
import { MenuItem } from "@/types";
import MenuItemCard from "@/components/menu/MenuItemCard";

const categories = [
  { name: "Classic Pizzas", icon: "🍕", color: "bg-red-100 dark:bg-red-900/30", description: "Timeless favorites" },
  { name: "Vegetarian Pizzas", icon: "🥬", color: "bg-green-100 dark:bg-green-900/30", description: "Fresh & healthy" },
  { name: "Meat Lovers", icon: "🥩", color: "bg-orange-100 dark:bg-orange-900/30", description: "Protein-packed" },
  { name: "Specialty / Gourmet Pizzas", icon: "👨‍🍳", color: "bg-purple-100 dark:bg-purple-900/30", description: "Premium selection" },
  { name: "Sides & Appetizers", icon: "🍟", color: "bg-yellow-100 dark:bg-yellow-900/30", description: "Perfect starters" },
  { name: "Beverages & Desserts", icon: "🥤", color: "bg-blue-100 dark:bg-blue-900/30", description: "Drinks & sweets" },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } },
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
    <div>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-red-600 via-orange-500 to-red-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Hot & Fresh Pizza{" "}
              <span className="text-yellow-300">Delivered</span> to Your Door
            </h1>
            <p className="text-lg md:text-xl text-red-100 mb-8 max-w-2xl mx-auto">
              Discover local pizza shops, explore their menus, and order mouthwatering pizza. From classic Margherita to gourmet specialties — we have it all.
            </p>
            <Link
              href="/browse-menu"
              className="inline-flex items-center space-x-2 bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-50 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
            >
              <span>Explore Pizza Menu</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 100" fill="none"><path d="M0 100L60 90C120 80 240 60 360 50C480 40 600 40 720 50C840 60 960 80 1080 85C1200 90 1320 80 1380 75L1440 70V100H1380C1320 100 1200 100 1080 100C960 100 840 100 720 100C600 100 480 100 360 100C240 100 120 100 60 100H0Z" className="fill-[var(--background)]" /></svg>
        </div>
      </section>

      {/* Featured Menu Items */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 dark:text-white mb-4">
              🔥 Featured Menu Items
            </h2>
            <p className="text-stone-600 dark:text-stone-400 max-w-2xl mx-auto">
              Hand-picked favorites from our top-rated restaurants. Fresh, delicious, and ready for delivery.
            </p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-stone-800 rounded-xl h-80 animate-pulse" />
              ))}
            </div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {featuredItems.map((item) => (
                <motion.div key={item._id} variants={fadeInUp}>
                  <MenuItemCard item={item} />
                </motion.div>
              ))}
            </motion.div>
          )}

          <div className="text-center mt-10">
            <Link
              href="/browse-menu"
              className="inline-flex items-center space-x-2 text-red-600 hover:text-red-700 font-semibold text-lg"
            >
              <span>View All Menu Items</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-stone-50 dark:bg-stone-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 dark:text-white mb-4">
              🍕 Pizza Categories
            </h2>
            <p className="text-stone-600 dark:text-stone-400">Explore our diverse range of categories</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {categories.map((cat) => (
              <motion.div key={cat.name} variants={fadeInUp}>
                <Link
                  href={`/browse-menu?category=${encodeURIComponent(cat.name)}`}
                  className={`${cat.color} rounded-xl p-6 text-center hover:scale-105 transition-transform block`}
                >
                  <span className="text-4xl block mb-3">{cat.icon}</span>
                  <h3 className="font-semibold text-stone-900 dark:text-stone-100 text-sm">{cat.name}</h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">{cat.description}</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose PizzaHub */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 dark:text-white mb-4">
              Why Choose PizzaHub?
            </h2>
            <p className="text-stone-600 dark:text-stone-400 max-w-2xl mx-auto">
              We are committed to delivering the best pizza experience
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Leaf, title: "Fresh Ingredients", desc: "We partner with restaurants that use only the freshest, locally-sourced ingredients.", color: "text-green-500" },
              { icon: Truck, title: "Fast Delivery", desc: "Get your pizza delivered hot and fresh. Our delivery network ensures speedy service.", color: "text-blue-500" },
              { icon: DollarSign, title: "Best Prices", desc: "Enjoy competitive pricing and exclusive deals. Great pizza shouldn't break the bank.", color: "text-yellow-500" },
              { icon: Star, title: "Top Quality", desc: "Every restaurant on our platform is vetted for quality, taste, and hygiene standards.", color: "text-red-500" },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="bg-white dark:bg-stone-800 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-stone-100 dark:border-stone-700"
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full bg-stone-50 dark:bg-stone-700 mb-4`}>
                  <item.icon className={`h-7 w-7 ${item.color}`} />
                </div>
                <h3 className="font-bold text-lg text-stone-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-stone-600 dark:text-stone-400">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How PizzaHub Works */}
      <section className="py-16 bg-gradient-to-br from-red-50 to-orange-50 dark:from-stone-900 dark:to-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 dark:text-white mb-4">
              How PizzaHub Works
            </h2>
            <p className="text-stone-600 dark:text-stone-400">Order your favorite pizza in 3 simple steps</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { step: "01", icon: ShoppingBag, title: "Browse Menu", desc: "Explore hundreds of pizza options from local restaurants. Use filters to find exactly what you crave." },
              { step: "02", icon: ChefHat, title: "Place Your Order", desc: "Select your pizza, choose delivery date and address. Add any special instructions for your order." },
              { step: "03", icon: Truck, title: "Get Delivered", desc: "Sit back and relax. Your fresh, hot pizza will be delivered right to your doorstep." },
            ].map((item) => (
              <motion.div key={item.step} variants={fadeInUp} className="text-center">
                <div className="relative inline-block mb-6">
                  <div className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center">
                    <item.icon className="h-10 w-10 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-bold text-xl text-stone-900 dark:text-white mb-3">{item.title}</h3>
                <p className="text-stone-600 dark:text-stone-400">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
