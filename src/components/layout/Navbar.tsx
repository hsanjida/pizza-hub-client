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
    <nav className="sticky top-0 z-50 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <Pizza className="h-8 w-8 text-red-600 group-hover:rotate-12 transition-transform" />
            <span className="text-2xl font-bold text-red-600">
              Pizza<span className="text-orange-500">Hub</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-stone-700 dark:text-stone-300 hover:text-red-600 dark:hover:text-red-400 font-medium transition-colors">
              Home
            </Link>
            <Link href="/browse-menu" className="text-stone-700 dark:text-stone-300 hover:text-red-600 dark:hover:text-red-400 font-medium transition-colors">
              Browse Menu
            </Link>

            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="h-5 w-5 text-yellow-500" />
                ) : (
                  <Moon className="h-5 w-5 text-stone-600" />
                )}
              </button>
            )}

            {loading ? (
              <div className="w-8 h-8 rounded-full bg-stone-200 dark:bg-stone-700 animate-pulse" />
            ) : user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center overflow-hidden">
                    {user.image ? (
                      <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      <User className="h-4 w-4 text-red-600" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-stone-700 dark:text-stone-300 hidden lg:block">
                    {user.name}
                  </span>
                  <ChevronDown className="h-4 w-4 text-stone-500" />
                </button>

                {dropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                    <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-stone-800 rounded-xl shadow-lg border border-stone-200 dark:border-stone-700 py-2 z-20">
                      <div className="px-4 py-2 border-b border-stone-100 dark:border-stone-700">
                        <p className="text-sm font-medium text-stone-900 dark:text-stone-100">{user.name}</p>
                        <p className="text-xs text-stone-500">{user.email}</p>
                      </div>
                      <Link
                        href={getDashboardLink()}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-700"
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                      <Link
                        href="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-700"
                      >
                        <Settings className="h-4 w-4" />
                        <span>Profile Settings</span>
                      </Link>
                      <button
                        onClick={() => { logout(); setDropdownOpen(false); }}
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 w-full"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link href="/sign-in" className="text-stone-700 dark:text-stone-300 hover:text-red-600 font-medium transition-colors">
                  Sign In
                </Link>
                <Link href="/sign-up" className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-stone-200 dark:border-stone-700">
            <Link href="/" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg">
              Home
            </Link>
            <Link href="/browse-menu" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg">
              Browse Menu
            </Link>
            {user ? (
              <>
                <Link href={getDashboardLink()} onClick={() => setIsOpen(false)} className="block px-4 py-2 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg">
                  Dashboard
                </Link>
                <Link href="/profile" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg">
                  Profile Settings
                </Link>
                <button onClick={() => { logout(); setIsOpen(false); }} className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/sign-in" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg">
                  Sign In
                </Link>
                <Link href="/sign-up" onClick={() => setIsOpen(false)} className="block px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg text-center">
                  Sign Up
                </Link>
              </>
            )}
            {/* Mobile Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex items-center space-x-2 w-full px-4 py-2 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
