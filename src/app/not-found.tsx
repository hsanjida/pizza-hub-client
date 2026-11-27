import Link from "next/link";
import { Pizza } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 px-4">
      <div className="text-center">
        <span className="text-8xl block mb-6">🍕</span>
        <h1 className="text-6xl font-extrabold text-red-600 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-4">
          Oops! This page got lost in delivery
        </h2>
        <p className="text-stone-600 dark:text-stone-400 mb-8 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved. Let us get you back on track!
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
            Go Home
          </Link>
          <Link href="/browse-menu" className="border border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 px-6 py-3 rounded-lg font-semibold transition-colors">
            Browse Menu
          </Link>
        </div>
      </div>
    </div>
  );
}
