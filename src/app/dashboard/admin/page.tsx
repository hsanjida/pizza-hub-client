"use client";

import { useEffect, useState } from "react";
import { Users, Store, ShoppingBag, UtensilsCrossed, Clock, ClipboardList } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import api from "@/lib/api";

export default function AdminOverview() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/users/stats/admin")
      .then(({ data }) => {
        if (data.success) setStats(data.stats);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats
    ? [
        { label: "Total Users", value: stats.totalUsers, icon: Users, color: "text-blue-600 bg-blue-50 dark:bg-blue-900/20" },
        { label: "Vendors", value: stats.totalVendors, icon: Store, color: "text-orange-600 bg-orange-50 dark:bg-orange-900/20" },
        { label: "Customers", value: stats.totalCustomers, icon: ShoppingBag, color: "text-green-600 bg-green-50 dark:bg-green-900/20" },
        { label: "Menu Items", value: stats.totalMenuItems, icon: UtensilsCrossed, color: "text-purple-600 bg-purple-50 dark:bg-purple-900/20" },
        { label: "Pending Items", value: stats.pendingItems, icon: Clock, color: "text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20" },
        { label: "Total Orders", value: stats.totalOrders, icon: ClipboardList, color: "text-red-600 bg-red-50 dark:bg-red-900/20" },
      ]
    : [];

  const chartData = stats
    ? [
        { name: "Vendors", count: stats.totalVendors },
        { name: "Customers", count: stats.totalCustomers },
        { name: "Menu Items", count: stats.totalMenuItems },
        { name: "Orders", count: stats.totalOrders },
      ]
    : [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-stone-500 mt-1">Platform overview, users, menu moderation, and transactions.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-32 bg-white dark:bg-stone-800 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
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

          <div className="bg-white dark:bg-stone-800 rounded-xl p-6 border border-stone-200 dark:border-stone-700">
            <h2 className="text-lg font-bold text-stone-900 dark:text-white mb-4">Platform Metrics</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#DC2626" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
