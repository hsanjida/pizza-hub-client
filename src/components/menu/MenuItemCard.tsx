"use client";

import Link from "next/link";
import { Heart, MapPin, Star } from "lucide-react";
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
    <div className="bg-white dark:bg-stone-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-stone-100 dark:border-stone-700 group flex flex-col h-full">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-stone-100 dark:bg-stone-700">
        {item.images && item.images.length > 0 ? (
          <img
            src={item.images[0]}
            alt={item.itemName}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">🍕</div>
        )}
        {isPremium && (
          <span className="absolute top-3 left-3 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
            <Star className="h-3 w-3 fill-current" /> Premium
          </span>
        )}
        <span className="absolute top-3 right-3 bg-white/90 dark:bg-stone-800/90 text-stone-800 dark:text-stone-200 text-xs font-medium px-2 py-1 rounded-full">
          {item.category}
        </span>
        {showFavorite && onToggleFavorite && (
          <button
            onClick={(e) => { e.preventDefault(); onToggleFavorite(item._id); }}
            className="absolute bottom-3 right-3 p-2 bg-white/90 dark:bg-stone-800/90 rounded-full hover:scale-110 transition-transform"
          >
            <Heart className={`h-4 w-4 ${isFavorited ? "fill-red-500 text-red-500" : "text-stone-400"}`} />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-lg text-stone-900 dark:text-white mb-1 line-clamp-1">
          {item.itemName}
        </h3>
        <p className="text-sm text-stone-500 dark:text-stone-400 mb-2 line-clamp-2 flex-1">
          {item.description}
        </p>
        <div className="flex items-center text-xs text-stone-500 dark:text-stone-400 mb-3">
          <MapPin className="h-3 w-3 mr-1" />
          <span className="truncate">{item.location}</span>
          <span className="mx-2">•</span>
          <span className="truncate">{item.vendorId?.businessName || item.vendorId?.name}</span>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-bold text-red-600 dark:text-red-400">
            {formatPrice(item.price)}
          </span>
          <Link
            href={`/menu/${item._id}`}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
