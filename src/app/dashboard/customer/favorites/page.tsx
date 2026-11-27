"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Favorite } from "@/types";
import MenuItemCard from "@/components/menu/MenuItemCard";
import Link from "next/link";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      const { data } = await api.get("/favorites");
      if (data.success) setFavorites(data.favorites);
    } catch {
      toast.error("Failed to fetch favorites");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleToggleFavorite = async (itemId: string) => {
    try {
      await api.delete(`/favorites/${itemId}`);
      toast.success("Removed from favorites");
      setFavorites((prev) => prev.filter((f) => f.itemId?._id !== itemId));
    } catch {
      toast.error("Failed to remove favorite");
    }
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-6">My Favorites</h1>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-80 bg-white dark:bg-stone-800 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700">
          <span className="text-5xl block mb-4">❤️</span>
          <p className="text-stone-500 mb-4">Your wishlist is empty</p>
          <Link href="/browse-menu" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-medium">
            Explore Pizzas
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map(
            (fav) =>
              fav.itemId && (
                <MenuItemCard
                  key={fav._id}
                  item={fav.itemId}
                  showFavorite
                  isFavorited
                  onToggleFavorite={handleToggleFavorite}
                />
              )
          )}
        </div>
      )}
    </div>
  );
}
