"use client";

import { useState } from "react";
import { ArrowBigUp, ArrowBigDown } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function VoteButtons({ resourceId, initialUpvotes, initialDownvotes }: { resourceId: string, initialUpvotes: number, initialDownvotes: number }) {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // We could implement optimistic UI here, but for simplicity we rely on router.refresh() 
  // after the db executes since server components render very fast.

  const handleVote = async (value: number) => {
    if (!session) {
      router.push("/login");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/resources/${resourceId}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value })
      });
      if (res.ok) {
        router.refresh(); 
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1 border border-slate-200 dark:border-slate-700 shadow-inner">
      <button disabled={loading} onClick={() => handleVote(1)} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-400 hover:text-emerald-500 transition-colors disabled:opacity-50">
        <ArrowBigUp className="w-7 h-7" />
      </button>
      <span className="font-bold text-slate-900 dark:text-white min-w-8 text-center text-lg">{initialUpvotes - initialDownvotes}</span>
      <button disabled={loading} onClick={() => handleVote(-1)} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-400 hover:text-red-500 transition-colors disabled:opacity-50">
        <ArrowBigDown className="w-7 h-7" />
      </button>
    </div>
  )
}
