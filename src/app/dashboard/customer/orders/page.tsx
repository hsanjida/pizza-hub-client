"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Eye, XCircle } from "lucide-react";
import api from "@/lib/api";
import { Order } from "@/types";
import { formatDate, formatPrice } from "@/lib/utils";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
  accepted: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
  rejected: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
  cancelled: "bg-stone-100 text-stone-700 dark:bg-stone-700 dark:text-stone-400",
};

export default function CustomerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get("/orders/my-orders");
      if (data.success) setOrders(data.orders);
    } catch {
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancel = async (orderId: string) => {
    try {
      await api.patch(`/orders/${orderId}/cancel`);
      toast.success("Order cancelled");
      fetchOrders();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to cancel order");
    }
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-6">My Orders</h1>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-white dark:bg-stone-800 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700">
          <span className="text-5xl block mb-4">🛒</span>
          <p className="text-stone-500 mb-4">You have not placed any orders yet</p>
          <Link href="/browse-menu" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-medium">
            Browse Menu
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700 p-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-stone-100 dark:bg-stone-700 flex-shrink-0">
                    {order.itemId?.images?.[0] ? (
                      <img src={order.itemId.images[0]} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span className="flex items-center justify-center h-full text-2xl">🍕</span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 dark:text-white">{order.itemId?.itemName}</h3>
                    <p className="text-sm text-stone-500">
                      Vendor: {order.vendorId?.businessName || order.vendorId?.name} • {formatPrice(order.itemId?.price || 0)}
                    </p>
                    <p className="text-xs text-stone-400">
                      Delivery: {formatDate(order.deliveryDate)} • {order.deliveryAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                  <Link
                    href={`/dashboard/customer/orders/${order._id}`}
                    className="p-2 bg-stone-100 dark:bg-stone-700 hover:bg-stone-200 dark:hover:bg-stone-600 rounded-lg text-stone-700 dark:text-stone-200"
                    title="View Details & Timeline"
                  >
                    <Eye className="h-4 w-4" />
                  </Link>
                  {order.status === "pending" && (
                    <button
                      onClick={() => handleCancel(order._id)}
                      className="p-2 bg-red-50 dark:bg-red-900/20 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-lg"
                      title="Cancel Order"
                    >
                      <XCircle className="h-4 w-4" />
                    </button>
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
