"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { Review } from "@/types";
import { formatDate } from "@/lib/utils";

export default function ReviewSection({ itemId }: { itemId: string }) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [avgRating, setAvgRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchReviews = async () => {
    try {
      const { data } = await api.get(`/reviews/item/${itemId}`);
      if (data.success) {
        setReviews(data.reviews);
        setAvgRating(data.averageRating);
        setTotalReviews(data.totalReviews);
      }
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { fetchReviews(); }, [itemId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) { toast.error("Please select a rating"); return; }
    setSubmitting(true);
    try {
      const { data } = await api.post("/reviews", { itemId, rating, comment });
      if (data.success) {
        toast.success("Review submitted! ⭐");
        setRating(0); setComment("");
        fetchReviews();
      }
    } catch (err: any) { toast.error(err.response?.data?.message || "Failed to submit review"); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="bg-white dark:bg-stone-800 rounded-2xl p-6 border border-stone-200 dark:border-stone-700">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-stone-900 dark:text-white">Reviews & Ratings</h2>
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className={`h-5 w-5 ${s <= Math.round(avgRating) ? "fill-yellow-400 text-yellow-400" : "text-stone-300"}`} />
            ))}
          </div>
          <span className="font-bold text-stone-900 dark:text-white">{avgRating}</span>
          <span className="text-stone-500">({totalReviews})</span>
        </div>
      </div>

      {/* Add Review Form */}
      {user?.role === "customer" && (
        <form onSubmit={handleSubmit} className="mb-8 p-4 bg-stone-50 dark:bg-stone-700/50 rounded-xl">
          <h3 className="font-semibold text-stone-900 dark:text-white mb-3">Write a Review</h3>
          <div className="flex items-center gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((s) => (
              <button key={s} type="button" onClick={() => setRating(s)} onMouseEnter={() => setHoverRating(s)} onMouseLeave={() => setHoverRating(0)}>
                <Star className={`h-7 w-7 cursor-pointer transition-colors ${s <= (hoverRating || rating) ? "fill-yellow-400 text-yellow-400" : "text-stone-300"}`} />
              </button>
            ))}
          </div>
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share your experience..." rows={3}
            className="w-full px-4 py-2.5 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none resize-none mb-3" />
          <button type="submit" disabled={submitting} className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50">
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      )}

      {/* Reviews List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => <div key={i} className="h-24 bg-stone-100 dark:bg-stone-700 rounded-lg animate-pulse" />)}
        </div>
      ) : reviews.length === 0 ? (
        <p className="text-center text-stone-500 py-8">No reviews yet. Be the first to review!</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review._id} className="p-4 border border-stone-100 dark:border-stone-700 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-sm font-bold text-red-600">
                    {review.customerId?.name?.[0] || "?"}
                  </div>
                  <span className="font-medium text-stone-900 dark:text-white text-sm">{review.customerId?.name}</span>
                </div>
                <span className="text-xs text-stone-500">{formatDate(review.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`h-4 w-4 ${s <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-stone-300"}`} />
                ))}
              </div>
              {review.comment && <p className="text-sm text-stone-600 dark:text-stone-400">{review.comment}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
