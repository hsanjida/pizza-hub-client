"use client";

import { useEffect, useState } from "react";
import { UtensilsCrossed, CheckCircle, Clock, ThumbsUp, Crown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import api from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

export default function VendorOverview() {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/users/stats/vendor").then(({ data }) => {
      if (data.success) setStats(data.stats);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: "Total Menu Items", value: stats.totalItems, icon: UtensilsCrossed, color: "text-blue-600 bg-blue-50 dark:bg-blue-900/20" },
    { label: "Active Items", value: stats.approvedItems, icon: CheckCircle, color: "text-green-600 bg-green-50 dark:bg-green-900/20" },
    { label: "Pending Orders", value: stats.pendingOrders, icon: Clock, color: "text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20" },
    { label: "Accepted Orders", value: stats.acceptedOrders, icon: ThumbsUp, color: "text-purple-600 bg-purple-50 dark:bg-purple-900/20" },
  ] : [];

  const chartData = stats ? [
    { name: "Total Items", count: stats.totalItems },
    { name: "Active Items", count: stats.approvedItems },
    { name: "Pending Orders", count: stats.pendingOrders },
    { name: "Accepted Orders", count: stats.acceptedOrders },
  ] : [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white">Vendor Dashboard</h1>
        <p className="text-stone-500 mt-1">Welcome back, {user?.name}! Manage your restaurant.</p>
      </div>

      {/* Subscription Badge */}
      {user?.subscriptionPlan === "premium" && (
        <div className="mb-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800 flex items-center gap-3">
          <Crown className="h-6 w-6 text-yellow-600" />
          <span className="font-semibold text-yellow-800 dark:text-yellow-200">Premium Vendor</span>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map((i) => <div key={i} className="h-32 bg-white dark:bg-stone-800 rounded-xl animate-pulse" />)}
        </div>
      ) : (
        <>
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

          <div className="bg-white dark:bg-stone-800 rounded-xl p-6 border border-stone-200 dark:border-stone-700">
            <h2 className="text-lg font-bold text-stone-900 dark:text-white mb-4">Restaurant Performance</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#EA580C" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
