"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import {
  LayoutDashboard, UtensilsCrossed, PlusCircle, ClipboardList,
  Crown, Settings, Users, FileText, CreditCard, Heart, Pizza,
  Menu, X, ShoppingBag,
} from "lucide-react";


const vendorLinks = [
  { href: "/dashboard/vendor", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/vendor/menu-items", label: "My Menu Items", icon: UtensilsCrossed },
  { href: "/dashboard/vendor/add-item", label: "Add Menu Item", icon: PlusCircle },
  { href: "/dashboard/vendor/orders", label: "Customer Orders", icon: ClipboardList },
  { href: "/dashboard/vendor/subscription", label: "Subscription", icon: Crown },
  { href: "/profile", label: "Profile Settings", icon: Settings },
];

const customerLinks = [
  { href: "/dashboard/customer", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/customer/orders", label: "My Orders", icon: ShoppingBag },
  { href: "/dashboard/customer/favorites", label: "Favorites", icon: Heart },
  { href: "/profile", label: "Profile Settings", icon: Settings },
];

const adminLinks = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/users", label: "Manage Users", icon: Users },
  { href: "/dashboard/admin/menu-items", label: "Manage Menu Items", icon: UtensilsCrossed },
  { href: "/dashboard/admin/transactions", label: "Transactions", icon: CreditCard },
  { href: "/profile", label: "Profile Settings", icon: Settings },
];

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/sign-in");
      return;
    }
    if (!loading && user) {
      const isAdmin = pathname.startsWith("/dashboard/admin");
      const isVendor = pathname.startsWith("/dashboard/vendor");
      const isCustomer = pathname.startsWith("/dashboard/customer");

      if (isAdmin && user.role !== "admin") router.push("/");
      if (isVendor && user.role !== "vendor") router.push("/");
      if (isCustomer && user.role !== "customer") router.push("/");
    }
  }, [user, loading, pathname]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin h-12 w-12 border-4 border-red-600 border-t-transparent rounded-full" />
    </div>
  );

  if (!user) return null;

  const links = user.role === "admin" ? adminLinks : user.role === "vendor" ? vendorLinks : customerLinks;

  return (
    <div className="min-h-screen flex">
      {/* Mobile Sidebar Toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-20 left-4 z-50 p-2 bg-white dark:bg-stone-800 rounded-lg shadow-lg border border-stone-200 dark:border-stone-700"
      >
        {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-30" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-16 h-[calc(100vh-4rem)] w-64 bg-white dark:bg-stone-800 border-r border-stone-200 dark:border-stone-700 z-40 transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-4 h-full flex flex-col">
          {/* User Info */}
          <div className="p-4 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-xl mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center">
                <Pizza className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="font-semibold text-stone-900 dark:text-white text-sm">{user.name}</p>
                <p className="text-xs text-stone-500 capitalize">{user.role} Dashboard</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-1 flex-1">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-red-50 dark:bg-red-900/20 text-red-600"
                      : "text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-700"
                  }`}
                >
                  <link.icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 lg:p-8 min-w-0">
        {children}
      </main>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-12 w-12 border-4 border-red-600 border-t-transparent rounded-full" />
      </div>
    }>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  );
}
