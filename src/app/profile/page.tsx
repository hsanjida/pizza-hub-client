"use client";

import { useState } from "react";
import { toast } from "sonner";
import { User, Camera } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import api from "@/lib/api";

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { toast.error("Name is required"); return; }
    setLoading(true);
    try {
      const { data } = await api.put("/users/profile", { name });
      if (data.success) {
        toast.success("Profile updated successfully!");
        await refreshUser();
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally { setLoading(false); }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen py-10">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-stone-900 dark:text-white mb-8">Profile Settings</h1>

        <div className="bg-white dark:bg-stone-800 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-700 p-6">
          {/* Avatar */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center overflow-hidden">
              {user.image ? (
                <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <User className="h-10 w-10 text-red-600" />
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-900 dark:text-white">{user.name}</h2>
              <p className="text-stone-500">{user.email}</p>
              <span className="inline-block mt-1 text-xs font-medium bg-red-100 dark:bg-red-900/20 text-red-600 px-2 py-0.5 rounded-full capitalize">{user.role}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Email</label>
              <input type="email" value={user.email} disabled
                className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-600 bg-stone-50 dark:bg-stone-700/50 text-stone-500 cursor-not-allowed" />
              <p className="text-xs text-stone-500 mt-1">Email cannot be changed</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Role</label>
              <input type="text" value={user.role} disabled
                className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-600 bg-stone-50 dark:bg-stone-700/50 text-stone-500 capitalize cursor-not-allowed" />
            </div>
            {user.role === "vendor" && (
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Business Name</label>
                <input type="text" value={user.businessName || ""} disabled
                  className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-600 bg-stone-50 dark:bg-stone-700/50 text-stone-500 cursor-not-allowed" />
              </div>
            )}
            <button type="submit" disabled={loading}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors disabled:opacity-50">
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
