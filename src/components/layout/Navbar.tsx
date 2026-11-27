"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import {
  Pizza,
  Menu,
  X,
  Sun,
  Moon,
  User,
  LayoutDashboard,
  Settings,
  LogOut,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

export default function Navbar() {
  const { user, logout, loading } = useAuth();
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const getDashboardLink = () => {
    if (!user) return "/sign-in";
    switch (user.role) {
      case "admin": return "/dashboard/admin";
      case "vendor": return "/dashboard/vendor";
      case "customer": return "/dashboard/customer";
      default: return "/dashboard/customer";
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#FBF7F0]/90 dark:bg-[#14110F]/90 backdrop-blur-xl border-b border-stone-200/80 dark:border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white shadow-sm group-hover:rotate-12 transition-transform duration-300">
              <Pizza className="h-5 w-5" />
            </div>
            <span className="text-2xl font-black tracking-tight text-stone-900 dark:text-white">
              Pizza<span className="text-red-600">Hub</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="text-sm font-semibold text-stone-700 dark:text-stone-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/browse-menu"
                className="text-sm font-semibold text-stone-700 dark:text-stone-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              >
                Browse Menu
              </Link>
              {user && (
                <Link
                  href={getDashboardLink()}
                  className="text-sm font-semibold text-stone-700 dark:text-stone-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  Dashboard
                </Link>
              )}
            </div>

            <div className="flex items-center gap-3 pl-4 border-l border-stone-200 dark:border-stone-800">
              {/* Theme Toggle */}
              {mounted && (
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="p-2.5 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:border-red-300 dark:hover:border-red-700 transition-colors"
                  aria-label="Toggle theme"
                >
                  {theme === "dark" ? (
                    <Sun className="h-4 w-4 text-amber-400" />
                  ) : (
                    <Moon className="h-4 w-4 text-stone-700" />
                  )}
                </button>
              )}

              {loading ? (
                <div className="w-9 h-9 rounded-full bg-stone-200 dark:bg-stone-800 animate-pulse" />
              ) : user ? (
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:border-red-300 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-full bg-red-100 dark:bg-red-900/40 flex items-center justify-center overflow-hidden">
                      {user.image ? (
                        <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                      ) : (
                        <User className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                    <span className="text-sm font-semibold text-stone-800 dark:text-stone-200 hidden lg:block">
                      {user.name}
                    </span>
                    <ChevronDown className="h-3.5 w-3.5 text-stone-500" />
                  </button>

                  {dropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                      <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-stone-900 rounded-2xl shadow-xl border border-stone-200 dark:border-stone-800 py-2 z-20">
                        <div className="px-4 py-2.5 border-b border-stone-100 dark:border-stone-800">
                          <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">{user.name}</p>
                          <p className="text-xs text-stone-500 truncate">{user.email}</p>
                        </div>
                        <Link
                          href={getDashboardLink()}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800"
                        >
                          <LayoutDashboard className="h-4 w-4" />
                          <span>Dashboard</span>
                        </Link>
                        <Link
                          href="/profile"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800"
                        >
                          <Settings className="h-4 w-4" />
                          <span>Profile Settings</span>
                        </Link>
                        <button
                          onClick={() => { logout(); setDropdownOpen(false); }}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 w-full"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Logout</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    href="/sign-in"
                    className="text-sm font-semibold text-stone-700 dark:text-stone-300 hover:text-red-600 px-3 py-2 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/sign-up"
                    className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow-md"
                  >
                    <span>Sign Up</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4 text-stone-700" />
                )}
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-stone-200 dark:border-stone-800">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2.5 text-sm font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl"
            >
              Home
            </Link>
            <Link
              href="/browse-menu"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2.5 text-sm font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl"
            >
              Browse Menu
            </Link>
            {user ? (
              <>
                <Link
                  href={getDashboardLink()}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2.5 text-sm font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl"
                >
                  Dashboard
                </Link>
                <Link
                  href="/profile"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2.5 text-sm font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl"
                >
                  Profile Settings
                </Link>
                <button
                  onClick={() => { logout(); setIsOpen(false); }}
                  className="block w-full text-left px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="pt-2 flex flex-col gap-2">
                <Link
                  href="/sign-in"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2.5 text-sm font-semibold text-center text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 rounded-full"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2.5 text-sm font-semibold bg-red-600 text-white hover:bg-red-700 rounded-full text-center"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
