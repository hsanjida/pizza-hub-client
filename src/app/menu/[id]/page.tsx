"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Heart, MapPin, Star, ShoppingBag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import api from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { MenuItem, Review } from "@/types";
import { formatPrice, formatDate } from "@/lib/utils";
import OrderForm from "@/components/orders/OrderForm";
import ReviewSection from "@/components/reviews/ReviewSection";

function ItemDetailsContent() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [item, setItem] = useState<MenuItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [orderOpen, setOrderOpen] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (!user) { router.push("/sign-in"); return; }
    const fetchItem = async () => {
      try {
        const { data } = await api.get(`/menu-items/${params.id}`);
        if (data.success) setItem(data.item);
        else toast.error("Menu item not found");
      } catch { toast.error("Failed to load item details"); }
      finally { setLoading(false); }
    };
    fetchItem();
    // Check favorite status
    if (user?.role === "customer") {
      api.get(`/favorites/check/${params.id}`).then(({ data }) => {
        if (data.success) setIsFavorited(data.isFavorited);
      }).catch(() => {});
    }
  }, [params.id, user]);

  const toggleFavorite = async () => {
    try {
      if (isFavorited) {
        await api.delete(`/favorites/${item?._id}`);
        toast.success("Removed from favorites");
      } else {
        await api.post(`/favorites/${item?._id}`);
        toast.success("Added to favorites ❤️");
      }
      setIsFavorited(!isFavorited);
    } catch (err: any) { toast.error(err.response?.data?.message || "Failed to update favorites"); }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin h-12 w-12 border-4 border-red-600 border-t-transparent rounded-full" />
    </div>
  );

  if (!item) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <span className="text-6xl mb-4">😕</span>
      <h2 className="text-2xl font-bold text-stone-700 dark:text-stone-300 mb-4">Item Not Found</h2>
      <Link href="/browse-menu" className="text-red-600 hover:text-red-700 font-semibold">← Back to Menu</Link>
    </div>
  );

  const canOrder = user?.role === "customer" && item.status === "approved" && item.vendorId._id !== user.id;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/browse-menu" className="inline-flex items-center text-stone-600 dark:text-stone-400 hover:text-red-600 mb-6">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Menu
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-700">
              {item.images?.length > 0 ? (
                <img src={item.images[currentImage]} alt={item.itemName} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-9xl">🍕</div>
              )}
            </div>
            {item.images?.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {item.images.map((img, i) => (
                  <button key={i} onClick={() => setCurrentImage(i)}
                    className={`w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${currentImage === i ? "border-red-500" : "border-transparent"}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <span className="text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/20 px-3 py-1 rounded-full">{item.category}</span>
              {item.vendorId?.subscriptionPlan === "premium" && (
                <span className="ml-2 text-sm font-medium text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1 rounded-full inline-flex items-center gap-1">
                  <Star className="h-3 w-3 fill-current" /> Premium
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-stone-900 dark:text-white">{item.itemName}</h1>

            <p className="text-stone-600 dark:text-stone-400 text-lg leading-relaxed">{item.description}</p>

            <div className="flex items-center text-stone-500 dark:text-stone-400 space-x-4">
              <span className="flex items-center"><MapPin className="h-4 w-4 mr-1" /> {item.location}</span>
              <span>•</span>
              <span>{item.vendorId?.businessName || item.vendorId?.name}</span>
            </div>

            <div className="text-4xl font-extrabold text-red-600 dark:text-red-400">{formatPrice(item.price)}</div>

            <div className="flex items-center gap-3">
              {canOrder && (
                <button onClick={() => setOrderOpen(true)} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 px-6 rounded-xl font-semibold text-lg transition-colors inline-flex items-center justify-center gap-2">
                  <ShoppingBag className="h-5 w-5" /> Order Now
                </button>
              )}
              {user?.role === "vendor" && item.vendorId._id === (user.id || user._id) && (
                <p className="text-sm text-stone-500 italic">You cannot order your own items</p>
              )}
              {user?.role === "admin" && (
                <p className="text-sm text-stone-500 italic">Admins cannot place orders</p>
              )}
              {user?.role === "customer" && (
                <button onClick={toggleFavorite} className="p-3 rounded-xl border border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-700 transition-colors">
                  <Heart className={`h-6 w-6 ${isFavorited ? "fill-red-500 text-red-500" : "text-stone-400"}`} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <ReviewSection itemId={item._id} />
        </div>

        {/* Order Form Dialog */}
        {orderOpen && item && (
          <OrderForm item={item} onClose={() => setOrderOpen(false)} />
        )}
      </div>
    </div>
  );
}

export default function ItemDetailsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-12 w-12 border-4 border-red-600 border-t-transparent rounded-full" />
      </div>
    }>
      <ItemDetailsContent />
    </Suspense>
  );
}
