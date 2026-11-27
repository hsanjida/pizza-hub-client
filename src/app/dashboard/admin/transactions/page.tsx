"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Transaction } from "@/types";
import { formatDate, formatPrice } from "@/lib/utils";

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/stripe/transactions")
      .then(({ data }) => {
        if (data.success) setTransactions(data.transactions);
      })
      .catch(() => toast.error("Failed to fetch transactions"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-6">Platform Transactions</h1>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-white dark:bg-stone-800 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : transactions.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700">
          <p className="text-stone-500">No transactions recorded yet</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-stone-50 dark:bg-stone-700">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Vendor</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Plan</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Amount</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-stone-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-700">
                {transactions.map((tx) => (
                  <tr key={tx._id}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-stone-900 dark:text-white text-sm">
                        {tx.vendorId?.businessName || tx.vendorId?.name}
                      </p>
                      <p className="text-xs text-stone-500">{tx.vendorId?.email}</p>
                    </td>
                    <td className="px-4 py-3 text-sm capitalize text-stone-700 dark:text-stone-300">{tx.plan}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-stone-900 dark:text-white">
                      {formatPrice(tx.amount)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full capitalize ${
                          tx.status === "completed"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                            : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400"
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-stone-500">{formatDate(tx.createdAt)}</td>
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
