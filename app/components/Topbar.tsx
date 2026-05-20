"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Sun, Moon, LogOut } from "lucide-react";

export default function Topbar() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    setMounted(true);
    // Fetch logged in user status
    async function checkUser() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch (err) {
        console.error("Failed checking auth status:", err);
      }
    }
    checkUser();
  }, []);

  async function handleLogout() {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (res.ok) {
        setUser(null);
        router.push("/login");
        router.refresh();
      }
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }

  // Prevent hydration mismatch on theme toggle by waiting for mount
  if (!mounted) {
    return (
      <nav className="w-full bg-white/80 dark:bg-[#0a0f18]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 px-8 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between min-h-[40px]">
          <span className="text-2xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
            GAMING BOI
          </span>
        </div>
      </nav>
    );
  }

  return (
    <nav className="w-full bg-white/80 dark:bg-[#0a0f18]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 px-8 py-4 sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link 
          href="/" 
          className="text-2xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-600 hover:scale-105 transition-transform duration-300"
        >
          GAMING BOI
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          {/* User Greeting */}
          {user && (
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300 hidden sm:block">
              Welcome, <span className="text-blue-600 dark:text-blue-400 font-bold">{user.name}</span>
            </span>
          )}

          <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block mx-1"></div>

          {/* Theme Toggle Button */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <Sun size={20} className="hover:rotate-45 transition-transform duration-300" />
            ) : (
              <Moon size={20} className="hover:-rotate-12 transition-transform duration-300" />
            )}
          </button>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 dark:text-slate-300 dark:hover:text-white dark:bg-[#1a2332] dark:hover:bg-[#222f43] dark:border-slate-700 px-4 py-2 rounded-lg transition-all duration-300 shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
