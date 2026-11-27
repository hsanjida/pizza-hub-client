"use client";

import Link from "next/link";
import { Heart, MapPin, Star, ArrowUpRight, Store } from "lucide-react";
import { MenuItem } from "@/types";
import { formatPrice } from "@/lib/utils";

interface MenuItemCardProps {
  item: MenuItem;
  showFavorite?: boolean;
  isFavorited?: boolean;
  onToggleFavorite?: (itemId: string) => void;
}

export default function MenuItemCard({ item, showFavorite, isFavorited, onToggleFavorite }: MenuItemCardProps) {
  const isPremium = item.vendorId?.subscriptionPlan === "premium";

  return (
    <div className="bg-white dark:bg-[#1E1A17] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200/80 dark:border-stone-800 group flex flex-col h-full">
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-stone-100 dark:bg-stone-800">
        {item.images && item.images.length > 0 ? (
          <img
            src={item.images[0]}
            alt={item.itemName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">🍕</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {isPremium && (
          <span className="absolute top-3 left-3 bg-amber-500 text-stone-950 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
            <Star className="h-3 w-3 fill-current" /> Premium
          </span>
        )}
        <span className="absolute top-3 right-3 bg-white/95 dark:bg-stone-900/90 backdrop-blur-sm text-stone-800 dark:text-stone-200 text-xs font-semibold px-3 py-1 rounded-full border border-stone-200/60 dark:border-stone-700">
          {item.category}
        </span>
        {showFavorite && onToggleFavorite && (
          <button
            onClick={(e) => { e.preventDefault(); onToggleFavorite(item._id); }}
            className="absolute bottom-3 right-3 p-2.5 bg-white/95 dark:bg-stone-900/90 rounded-full hover:scale-110 transition-transform shadow-sm"
            aria-label="Toggle favorite"
          >
            <Heart className={`h-4 w-4 ${isFavorited ? "fill-red-500 text-red-500" : "text-stone-400"}`} />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-bold text-lg text-stone-900 dark:text-white line-clamp-1 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
            {item.itemName}
          </h3>
        </div>

        <p className="text-sm text-stone-500 dark:text-stone-400 mb-4 line-clamp-2 flex-1 leading-relaxed">
          {item.description}
        </p>

        <div className="flex items-center gap-3 text-xs text-stone-500 dark:text-stone-400 mb-4 pb-4 border-b border-stone-100 dark:border-stone-800">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 text-red-500 flex-shrink-0" />
            <span className="truncate">{item.location}</span>
          </span>
          <span className="text-stone-300 dark:text-stone-700">•</span>
          <span className="inline-flex items-center gap-1 truncate">
            <Store className="h-3.5 w-3.5 text-orange-500 flex-shrink-0" />
            <span className="truncate">{item.vendorId?.businessName || item.vendorId?.name}</span>
          </span>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-xs uppercase tracking-wider text-stone-400 block font-medium">Price</span>
            <span className="text-xl font-black text-stone-900 dark:text-white">
              {formatPrice(item.price)}
            </span>
          </div>
          <Link
            href={`/menu/${item._id}`}
            className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
