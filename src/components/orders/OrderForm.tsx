"use client";

import { useState } from "react";
import { toast } from "sonner";
import { X, Calendar, MapPin, MessageSquare } from "lucide-react";
import api from "@/lib/api";
import { MenuItem } from "@/types";

interface OrderFormProps {
  item: MenuItem;
  onClose: () => void;
}

export default function OrderForm({ item, onClose }: OrderFormProps) {
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deliveryDate || !deliveryAddress) {
      toast.error("Please fill in delivery date and address");
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post("/orders", {
        itemId: item._id,
        deliveryDate,
        deliveryAddress,
        message,
      });
      if (data.success) {
        toast.success("Order placed successfully! 🎉");
        onClose();
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-stone-800 rounded-2xl shadow-xl max-w-md w-full p-6 z-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-stone-900 dark:text-white">Place Order</h2>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 dark:hover:bg-stone-700 rounded-lg">
            <X className="h-5 w-5 text-stone-500" />
          </button>
        </div>

        {/* Item Summary */}
        <div className="flex items-center gap-3 p-3 bg-stone-50 dark:bg-stone-700 rounded-lg mb-6">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-stone-200 flex-shrink-0">
            {item.images?.[0] ? (
              <img src={item.images[0]} alt={item.itemName} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-2xl">🍕</div>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-stone-900 dark:text-white text-sm">{item.itemName}</h3>
            <p className="text-xs text-stone-500">{item.vendorId?.businessName}</p>
            <p className="text-red-600 font-bold">${item.price.toFixed(2)}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="flex items-center text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
              <Calendar className="h-4 w-4 mr-1" /> Delivery Date
            </label>
            <input
              type="date"
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="w-full px-4 py-2.5 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="flex items-center text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
              <MapPin className="h-4 w-4 mr-1" /> Delivery Address
            </label>
            <input
              type="text"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="Enter your delivery address"
              className="w-full px-4 py-2.5 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="flex items-center text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
              <MessageSquare className="h-4 w-4 mr-1" /> Special Instructions (Optional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Any special instructions..."
              rows={3}
              className="w-full px-4 py-2.5 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50"
          >
            {loading ? "Placing Order..." : "Confirm Order"}
          </button>
        </form>
      </div>
    </div>
  );
}
