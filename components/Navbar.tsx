"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Search, Upload, User as UserIcon, LogOut, LayoutDashboard } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel border-b border-white/20 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-8 h-8 rounded overflow-hidden transform group-hover:scale-105 transition-transform">
            <Image src="/Logo.png" alt="HiveNote Logo" fill sizes="32px" className="object-contain" />
          </div>
          <span className="text-2xl font-black tracking-tight text-blue-900 dark:text-blue-400">
            HiveNote
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/search" className="text-sm font-medium hover:text-blue-600 transition-colors flex items-center gap-1">
            <Search className="w-4 h-4" /> Browse
          </Link>
          
          {session ? (
            <>
              <Link href="/upload" className="text-sm font-medium hover:text-blue-600 transition-colors flex items-center gap-1">
                <Upload className="w-4 h-4" /> Upload
              </Link>
              <Link href="/dashboard" className="text-sm font-medium hover:text-blue-600 transition-colors flex items-center gap-1">
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
              {session.user.role === "ADMIN" && (
                <Link href="/admin" className="text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors">
                  Admin Panel
                </Link>
              )}
              <button 
                onClick={() => signOut({ callbackUrl: '/' })}
                className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors flex items-center gap-1"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
              <Link href="/profile" className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 hover:bg-blue-200 dark:bg-blue-900 dark:hover:bg-blue-800 text-blue-900 dark:text-blue-100 transition-colors">
                <UserIcon className="w-4 h-4" />
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-bold hover:text-blue-600 transition-colors">
                Log in
              </Link>
              <Link href="/register" className="text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
                Sign up free
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
