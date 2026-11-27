"use client";

import { CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 px-4">
      <div className="text-center max-w-md">
        <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-stone-900 dark:text-white mb-4">Payment Successful! 🎉</h1>
        <p className="text-stone-600 dark:text-stone-400 mb-8">
          Your premium subscription has been activated. You can now publish unlimited menu items and enjoy all premium features.
        </p>
        <Link href="/dashboard/vendor/subscription" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
          <ArrowLeft className="h-4 w-4" /> Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
