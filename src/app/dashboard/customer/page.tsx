"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag, Clock, CheckCircle, XCircle, ArrowRight } from "lucide-react";
import api from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { Order } from "@/types";
import { formatDate } from "@/lib/utils";

export default function CustomerOverview() {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/users/stats/customer"),
      api.get("/orders/my-orders"),
    ])
      .then(([statsRes, ordersRes]) => {
        if (statsRes.data.success) setStats(statsRes.data.stats);
        if (ordersRes.data.success) setRecentOrders(ordersRes.data.orders.slice(0, 5));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats
    ? [
        { label: "Total Orders", value: stats.totalOrders, icon: ShoppingBag, color: "text-blue-600 bg-blue-50 dark:bg-blue-900/20" },
        { label: "Pending Orders", value: stats.pendingOrders, icon: Clock, color: "text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20" },
        { label: "Accepted Orders", value: stats.acceptedOrders, icon: CheckCircle, color: "text-green-600 bg-green-50 dark:bg-green-900/20" },
        { label: "Cancelled Orders", value: stats.cancelledOrders, icon: XCircle, color: "text-red-600 bg-red-50 dark:bg-red-900/20" },
      ]
    : [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white">Customer Dashboard</h1>
        <p className="text-stone-500 mt-1">Welcome back, {user?.name}! Track your orders and favorites.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-white dark:bg-stone-800 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((card) => (
            <div key={card.label} className="bg-white dark:bg-stone-800 rounded-xl p-5 border border-stone-200 dark:border-stone-700">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.color} mb-3`}>
                <card.icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-stone-900 dark:text-white">{card.value}</p>
              <p className="text-sm text-stone-500">{card.label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-stone-900 dark:text-white">Recent Orders</h2>
          <Link href="/dashboard/customer/orders" className="text-sm text-red-600 hover:text-red-700 font-medium inline-flex items-center gap-1">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="text-stone-500 text-sm py-6 text-center">No orders yet. Explore our menu to place your first order!</p>
        ) : (
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <Link
                key={order._id}
                href={`/dashboard/customer/orders/${order._id}`}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-stone-50 dark:hover:bg-stone-700/50 border border-stone-100 dark:border-stone-700 transition-colors"
              >
                <div>
                  <p className="font-medium text-stone-900 dark:text-white text-sm">{order.itemId?.itemName}</p>
                  <p className="text-xs text-stone-500">Delivery: {formatDate(order.deliveryDate)}</p>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full capitalize bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300">
                  {order.status}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
