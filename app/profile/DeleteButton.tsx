"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

export default function DeleteButton({ id }: { id: string }) {
  const router = useRouter();

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    if(confirm("Are you sure you want to delete this resource permanently?")) {
      const res = await fetch(`/api/resources/${id}`, { method: "DELETE" });
      if(res.ok) router.refresh();
    }
  }

  return (
    <button onClick={handleDelete} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors" title="Delete Resource">
      <Trash2 className="w-5 h-5" />
    </button>
  );
}
