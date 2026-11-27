"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Crown, Check, Zap, Shield, Star } from "lucide-react";
import api from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

export default function SubscriptionPage() {
  const { user, refreshUser } = useAuth();
  const [subscription, setSubscription] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [upgrading, setUpgrading] = useState(false);

  useEffect(() => {
    api.get("/stripe/my-subscription").then(({ data }) => {
      if (data.success) setSubscription(data.subscription);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleUpgrade = async () => {
    setUpgrading(true);
    try {
      const { data } = await api.post("/stripe/create-checkout-session");
      if (data.success && data.url) {
        window.location.href = data.url;
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to start checkout");
    } finally { setUpgrading(false); }
  };

  const isPremium = subscription?.plan === "premium" && subscription?.isActive;

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-6">Subscription</h1>

      {/* Current Plan */}
      <div className={`p-6 rounded-xl mb-8 border ${isPremium ? "bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/10 dark:to-orange-900/10 border-yellow-200 dark:border-yellow-800" : "bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700"}`}>
        <div className="flex items-center gap-3 mb-2">
          <Crown className={`h-6 w-6 ${isPremium ? "text-yellow-600" : "text-stone-400"}`} />
          <h2 className="text-xl font-bold text-stone-900 dark:text-white">
            Current Plan: <span className={isPremium ? "text-yellow-600" : "text-stone-500"}>{isPremium ? "Premium" : "Free"}</span>
          </h2>
        </div>
        {isPremium && subscription?.expiresAt && (
          <p className="text-sm text-stone-500">Expires: {new Date(subscription.expiresAt).toLocaleDateString()}</p>
        )}
      </div>

      {/* Plan Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Free Plan */}
        <div className="bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700 p-6">
          <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-1">Free Plan</h3>
          <p className="text-3xl font-extrabold text-stone-900 dark:text-white mb-6">$0<span className="text-sm font-normal text-stone-500">/forever</span></p>
          <ul className="space-y-3">
            {["Max 3 active menu items", "Basic vendor dashboard", "Order management", "Standard support"].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
                <Check className="h-4 w-4 text-green-500 flex-shrink-0" /> {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Premium Plan */}
        <div className="bg-gradient-to-br from-red-600 to-orange-600 rounded-xl p-6 text-white relative overflow-hidden">
          <div className="absolute top-3 right-3 bg-yellow-400 text-stone-900 text-xs font-bold px-2 py-1 rounded-full">RECOMMENDED</div>
          <h3 className="text-xl font-bold mb-1">Premium Plan</h3>
          <p className="text-3xl font-extrabold mb-6">$29.99<span className="text-sm font-normal opacity-80">/year</span></p>
          <ul className="space-y-3 mb-6">
            {["Unlimited active menu items", "Premium vendor badge ⭐", "Featured menu placement", "Priority support", "All Free features included"].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-yellow-300 flex-shrink-0" /> {f}
              </li>
            ))}
          </ul>
          {!isPremium && (
            <button onClick={handleUpgrade} disabled={upgrading}
              className="w-full bg-white text-red-600 py-3 rounded-lg font-bold hover:bg-yellow-50 transition-colors disabled:opacity-50 inline-flex items-center justify-center gap-2">
              <Zap className="h-5 w-5" />
              {upgrading ? "Redirecting..." : "Upgrade to Premium"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
