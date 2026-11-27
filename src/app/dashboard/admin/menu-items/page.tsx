"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Check, X, Search } from "lucide-react";
import api from "@/lib/api";
import { MenuItem } from "@/types";
import { formatPrice } from "@/lib/utils";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
  approved: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
  rejected: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
  inactive: "bg-stone-100 text-stone-700 dark:bg-stone-700 dark:text-stone-400",
};

export default function AdminMenuItemsPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const fetchItems = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (statusFilter) params.set("status", statusFilter);
      const { data } = await api.get(`/menu-items/admin/all?${params.toString()}`);
      if (data.success) setItems(data.items);
    } catch {
      toast.error("Failed to fetch menu items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [statusFilter]);

  const updateStatus = async (id: string, status: string) => {
    try {
      await api.patch(`/menu-items/${id}/status`, { status });
      toast.success(`Item marked as ${status}`);
      fetchItems();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-6">Manage Menu Items</h1>

      <div className="bg-white dark:bg-stone-800 rounded-xl p-4 border border-stone-200 dark:border-stone-700 mb-6 flex flex-col sm:flex-row gap-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchItems();
          }}
          className="relative flex-1"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search menu items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white outline-none"
          />
        </form>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white outline-none"
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-white dark:bg-stone-800 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-stone-50 dark:bg-stone-700">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Item</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Vendor</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Price</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-700">
                {items.map((item) => (
                  <tr key={item._id}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-stone-900 dark:text-white text-sm">{item.itemName}</p>
                      <p className="text-xs text-stone-500">{item.category}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-stone-600 dark:text-stone-400">
                      {item.vendorId?.businessName || item.vendorId?.name}
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-stone-900 dark:text-white">{formatPrice(item.price)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full capitalize ${statusColors[item.status]}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {item.status !== "approved" && (
                          <button
                            onClick={() => updateStatus(item._id, "approved")}
                            className="p-1.5 bg-green-50 text-green-600 hover:bg-green-100 dark:bg-green-900/20 rounded-lg"
                            title="Approve"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                        )}
                        {item.status !== "rejected" && (
                          <button
                            onClick={() => updateStatus(item._id, "rejected")}
                            className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 rounded-lg"
                            title="Reject"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
