import Link from "next/link";
import { ArrowRight, BookOpen, Search, Upload } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-blue-900 text-white py-20 lg:py-32 flex-grow flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-blue-700 opacity-90 z-0"></div>
        <div className="container relative z-10 mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
          
          <div className="md:w-1/2 space-y-8 animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
              Master Your Semesters with <span className="text-blue-300">HiveNote</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-lg">
              The premium peer-to-peer academic resource sharing platform. Find top-rated study materials, notes, and past exams tagged perfectly for your units.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/register" className="px-8 py-4 bg-white text-blue-900 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 text-center flex justify-center items-center gap-2">
                Get Started <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/search" className="px-8 py-4 bg-blue-800/50 backdrop-blur border border-blue-400/30 text-white rounded-full font-bold text-lg hover:bg-blue-800/70 transition-all text-center">
                Browse Resources
              </Link>
            </div>
          </div>

          <div className="md:w-1/2 flex justify-center relative">
             <div className="relative w-64 h-64 md:w-96 md:h-96 bg-white/10 rounded-full backdrop-blur-3xl flex items-center justify-center p-8 animate-float shadow-2xl border border-white/20">
               <Image src="/Logo.png" alt="HiveNote App Logo" fill className="object-contain drop-shadow-2xl p-8" />
             </div>
          </div>
          
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Why use HiveNote?</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
              Built for students who want to excel. Everything you need to find the right materials fast.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all hover:-translate-y-2 group">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Search className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Smart Search</h3>
              <p className="text-slate-600 dark:text-slate-400">Filter instantly by subject and unit to find exactly what you need for your next exam.</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all hover:-translate-y-2 group">
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Upload className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Easy Uploads</h3>
              <p className="text-slate-600 dark:text-slate-400">Share your PDFs and help your peers. Tag them appropriately so everyone benefits.</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all hover:-translate-y-2 group">
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Quality Assured</h3>
              <p className="text-slate-600 dark:text-slate-400">Community-driven upvotes ensure the best notes rise to the top. Low quality? Downvoted and flagged.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
