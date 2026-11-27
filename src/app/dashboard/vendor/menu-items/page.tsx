"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Edit, Trash2, Eye, ToggleLeft, ToggleRight } from "lucide-react";
import api from "@/lib/api";
import { MenuItem } from "@/types";
import { formatPrice } from "@/lib/utils";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
  approved: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
  rejected: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
  inactive: "bg-stone-100 text-stone-700 dark:bg-stone-700 dark:text-stone-400",
};

export default function VendorMenuItems() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    try {
      const { data } = await api.get("/menu-items/vendor/my-items");
      if (data.success) setItems(data.items);
    } catch { toast.error("Failed to fetch menu items"); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    try {
      await api.delete(`/menu-items/${id}`);
      toast.success("Item deleted");
      fetchItems();
    } catch (err: any) { toast.error(err.response?.data?.message || "Failed to delete"); }
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-6">My Menu Items</h1>

      {loading ? (
        <div className="space-y-4">{[1,2,3].map((i) => <div key={i} className="h-20 bg-white dark:bg-stone-800 rounded-xl animate-pulse" />)}</div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700">
          <span className="text-5xl block mb-4">🍕</span>
          <p className="text-stone-500 mb-4">You haven&apos;t added any menu items yet</p>
          <a href="/dashboard/vendor/add-item" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium">Add Your First Item</a>
        </div>
      ) : (
        <div className="bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-stone-50 dark:bg-stone-700">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Item</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Category</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Price</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-700">
                {items.map((item) => (
                  <tr key={item._id} className="hover:bg-stone-50 dark:hover:bg-stone-700/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-stone-100 dark:bg-stone-700 flex-shrink-0">
                          {item.images?.[0] ? <img src={item.images[0]} alt="" className="w-full h-full object-cover" /> : <span className="flex items-center justify-center h-full text-lg">🍕</span>}
                        </div>
                        <span className="font-medium text-stone-900 dark:text-white text-sm">{item.itemName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-stone-600 dark:text-stone-400">{item.category}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-stone-900 dark:text-white">{formatPrice(item.price)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${statusColors[item.status]}`}>{item.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleDelete(item._id)} className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-500" title="Delete">
                          <Trash2 className="h-4 w-4" />
                        </button>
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
