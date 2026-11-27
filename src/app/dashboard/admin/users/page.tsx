"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Search, ShieldBan, ShieldCheck } from "lucide-react";
import api from "@/lib/api";
import { User } from "@/types";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (role) params.set("role", role);
      const { data } = await api.get(`/users?${params.toString()}`);
      if (data.success) setUsers(data.users);
    } catch {
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [role]);

  const toggleBlock = async (userId: string, isBlocked: boolean) => {
    try {
      const endpoint = isBlocked ? `/users/${userId}/unblock` : `/users/${userId}/block`;
      await api.patch(endpoint);
      toast.success(isBlocked ? "User unblocked" : "User blocked");
      fetchUsers();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Action failed");
    }
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-6">Manage Users</h1>

      <div className="bg-white dark:bg-stone-800 rounded-xl p-4 border border-stone-200 dark:border-stone-700 mb-6 flex flex-col sm:flex-row gap-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchUsers();
          }}
          className="relative flex-1"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white outline-none"
          />
        </form>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="px-4 py-2 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white outline-none"
        >
          <option value="">All Roles</option>
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
          <option value="admin">Admin</option>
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
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">User</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Role</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-700">
                {users.map((u) => {
                  const uid = (u._id || u.id) as string;
                  return (
                    <tr key={uid}>
                      <td className="px-4 py-3">
                        <p className="font-medium text-stone-900 dark:text-white text-sm">{u.name}</p>
                        <p className="text-xs text-stone-500">{u.email}</p>
                      </td>
                      <td className="px-4 py-3 text-sm capitalize text-stone-700 dark:text-stone-300">{u.role}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded-full ${
                            u.isBlocked
                              ? "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400"
                              : "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                          }`}
                        >
                          {u.isBlocked ? "Blocked" : "Active"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {u.role !== "admin" && (
                          <button
                            onClick={() => toggleBlock(uid, u.isBlocked)}
                            className={`inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg ${
                              u.isBlocked
                                ? "bg-green-50 text-green-600 hover:bg-green-100 dark:bg-green-900/20"
                                : "bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20"
                            }`}
                          >
                            {u.isBlocked ? <ShieldCheck className="h-3.5 w-3.5" /> : <ShieldBan className="h-3.5 w-3.5" />}
                            {u.isBlocked ? "Unblock" : "Block"}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
