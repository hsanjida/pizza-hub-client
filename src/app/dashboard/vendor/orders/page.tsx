"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Check, X } from "lucide-react";
import api from "@/lib/api";
import { Order } from "@/types";
import { formatDate } from "@/lib/utils";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
  accepted: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
  rejected: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
  cancelled: "bg-stone-100 text-stone-700 dark:bg-stone-700 dark:text-stone-400",
};

export default function VendorOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get("/orders/vendor-orders");
      if (data.success) setOrders(data.orders);
    } catch { toast.error("Failed to fetch orders"); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatus = async (orderId: string, status: "accepted" | "rejected") => {
    try {
      await api.patch(`/orders/${orderId}/status`, { status });
      toast.success(`Order ${status}!`);
      fetchOrders();
    } catch (err: any) { toast.error(err.response?.data?.message || "Failed to update order"); }
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-6">Customer Orders</h1>

      {loading ? (
        <div className="space-y-4">{[1,2,3].map((i) => <div key={i} className="h-24 bg-white dark:bg-stone-800 rounded-xl animate-pulse" />)}</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700">
          <span className="text-5xl block mb-4">📋</span>
          <p className="text-stone-500">No orders yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700 p-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-stone-100 dark:bg-stone-700 flex-shrink-0">
                    {order.itemId?.images?.[0] ? <img src={order.itemId.images[0]} alt="" className="w-full h-full object-cover" /> : <span className="flex items-center justify-center h-full text-xl">🍕</span>}
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 dark:text-white">{order.itemId?.itemName}</h3>
                    <p className="text-sm text-stone-500">Customer: {order.customerId?.name} ({order.customerId?.email})</p>
                    <p className="text-xs text-stone-400">Delivery: {formatDate(order.deliveryDate)} • {order.deliveryAddress}</p>
                    {order.message && <p className="text-xs text-stone-400 mt-1 italic">&quot;{order.message}&quot;</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[order.status]}`}>{order.status}</span>
                  {order.status === "pending" && (
                    <>
                      <button onClick={() => handleStatus(order._id, "accepted")} className="p-2 bg-green-50 dark:bg-green-900/20 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/40 rounded-lg" title="Accept">
                        <Check className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleStatus(order._id, "rejected")} className="p-2 bg-red-50 dark:bg-red-900/20 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-lg" title="Reject">
                        <X className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
