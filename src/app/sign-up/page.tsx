"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { Eye, EyeOff, Pizza } from "lucide-react";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"customer" | "vendor">("customer");
  const [businessName, setBusinessName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [firebaseLoading, setFirebaseLoading] = useState(false);
  const { register, loginWithFirebase } = useAuth();
  const router = useRouter();

  const validatePassword = (pw: string) => {
    if (pw.length < 6) return "Password must be at least 6 characters";
    if (!/[A-Z]/.test(pw)) return "Password must contain at least one uppercase letter";
    if (!/[a-z]/.test(pw)) return "Password must contain at least one lowercase letter";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Please fill in all required fields");
      return;
    }
    const pwError = validatePassword(password);
    if (pwError) {
      toast.error(pwError);
      return;
    }
    if (role === "vendor" && !businessName) {
      toast.error("Business name is required for vendors");
      return;
    }
    setLoading(true);
    try {
      const user = await register({
        name,
        email,
        password,
        role,
        businessName: role === "vendor" ? businessName : undefined,
      });
      toast.success("Account created successfully! 🎉");
      router.push(user.role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer");
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleFirebaseSignUp = async () => {
    if (role === "vendor" && !businessName.trim()) {
      toast.error("Please enter your Business Name before signing up as a Vendor");
      return;
    }
    setFirebaseLoading(true);
    try {
      const user = await loginWithFirebase(role, role === "vendor" ? businessName : undefined);
      toast.success("Signed up with Firebase! 🎉");
      router.push(user.role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer");
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message || "Firebase sign-up failed");
    } finally {
      setFirebaseLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Pizza className="h-12 w-12 text-red-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-stone-900 dark:text-white">Create Account</h1>
          <p className="text-stone-600 dark:text-stone-400 mt-2">Join PizzaHub today</p>
        </div>

        <div className="bg-white dark:bg-stone-800 rounded-2xl shadow-lg border border-stone-200 dark:border-stone-700 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none" required />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none" required />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Password</label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none pr-12" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400">
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <p className="text-xs text-stone-500 mt-1">Min 6 chars, 1 uppercase, 1 lowercase</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">Account Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setRole("customer")}
                  className={`p-3 rounded-lg border-2 text-center transition-all ${role === "customer" ? "border-red-500 bg-red-50 dark:bg-red-900/20" : "border-stone-200 dark:border-stone-600 hover:border-stone-300"}`}>
                  <span className="text-2xl block mb-1">🛒</span>
                  <span className="text-sm font-medium text-stone-900 dark:text-white">Customer</span>
                </button>
                <button type="button" onClick={() => setRole("vendor")}
                  className={`p-3 rounded-lg border-2 text-center transition-all ${role === "vendor" ? "border-red-500 bg-red-50 dark:bg-red-900/20" : "border-stone-200 dark:border-stone-600 hover:border-stone-300"}`}>
                  <span className="text-2xl block mb-1">🏪</span>
                  <span className="text-sm font-medium text-stone-900 dark:text-white">Vendor</span>
                </button>
              </div>
            </div>

            {role === "vendor" && (
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Business Name</label>
                <input type="text" value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="Your Pizza Shop" className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none" required />
              </div>
            )}

            <button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50">
              {loading ? "Creating Account..." : "Sign Up"}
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
            onClick={handleFirebaseSignUp}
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
              Already have an account?{" "}
              <Link href="/sign-in" className="text-red-600 hover:text-red-700 font-semibold">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
