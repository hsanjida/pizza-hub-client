"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { Eye, EyeOff, Pizza } from "lucide-react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [firebaseLoading, setFirebaseLoading] = useState(false);
  const { login, loginWithFirebase } = useAuth();
  const router = useRouter();

  const redirectByRole = (role: string) => {
    switch (role) {
      case "admin": router.push("/dashboard/admin"); break;
      case "vendor": router.push("/dashboard/vendor"); break;
      default: router.push("/dashboard/customer"); break;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success("Welcome back! 🍕");
      redirectByRole(user.role);
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleFirebaseSignIn = async () => {
    setFirebaseLoading(true);
    try {
      const user = await loginWithFirebase();
      toast.success("Signed in with Firebase! 🍕");
      redirectByRole(user.role);
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message || "Firebase sign-in failed");
    } finally {
      setFirebaseLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Pizza className="h-12 w-12 text-red-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-stone-900 dark:text-white">Welcome Back</h1>
          <p className="text-stone-600 dark:text-stone-400 mt-2">Sign in to your PizzaHub account</p>
        </div>

        <div className="bg-white dark:bg-stone-800 rounded-2xl shadow-lg border border-stone-200 dark:border-stone-700 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-stone-200 dark:border-stone-700" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-stone-800 px-2 text-stone-500">Or continue with</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleFirebaseSignIn}
            disabled={firebaseLoading}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 hover:bg-stone-50 dark:hover:bg-stone-600 text-stone-800 dark:text-white font-medium transition-colors disabled:opacity-50"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path fill="#FFA000" d="M3.89 15.672L6.255.461A.542.542 0 017.27.288l2.543 4.771zm16.794 3.692l-2.25-14a.54.54 0 00-.919-.295L3.316 19.365l7.856 4.427a1.621 1.621 0 001.588 0z" />
              <path fill="#F57F17" d="M12.905 7.213l-2.99-5.689a.542.542 0 00-.96.017L3.316 19.365z" />
              <path fill="#FFCA28" d="M3.316 19.365l9.589-12.152 7.779 12.152-7.856 4.427a1.621 1.621 0 01-1.588 0z" />
            </svg>
            <span>{firebaseLoading ? "Connecting..." : "Continue with Firebase Auth"}</span>
          </button>

          <div className="mt-6 text-center">
            <p className="text-sm text-stone-600 dark:text-stone-400">
              Don&apos;t have an account?{" "}
              <Link href="/sign-up" className="text-red-600 hover:text-red-700 font-semibold">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
