"use client";

import { useState, useEffect } from "react";
import { AlertTriangle, Check, X, BookOpen, Filter } from "lucide-react";
import Link from "next/link";

interface Resource {
  id: string;
  title: string;
  subject: string;
  unit: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  filePath: string;
  createdAt: string;
  uploader: { name: string; email: string; role: string };
  downvotes: number;
}

export default function ContentApproval() {
  const [content, setContent] = useState<Resource[]>([]);
  const [filter, setFilter] = useState<"ALL" | "PENDING" | "APPROVED" | "REJECTED">("PENDING");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContent(filter);
  }, [filter]);

  const fetchContent = async (currentFilter: string) => {
    setLoading(true);
    const res = await fetch(`/api/admin/content?status=${currentFilter}`);
    if (res.ok) setContent(await res.json());
    setLoading(false);
  };

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    const res = await fetch(`/api/resources/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus })
    });
    if (res.ok) fetchContent(filter);
  };

  return (
    <div className="mt-16 border-t border-slate-200 dark:border-slate-800 pt-12 animate-fade-in-up">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Content Approval</h2>
            <p className="text-slate-500 mt-1">Review and moderate platform uploads from specific students.</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
           <Filter className="w-5 h-5 text-slate-400 ml-2" />
           <select 
             value={filter} 
             onChange={(e) => setFilter(e.target.value as any)}
             className="bg-transparent border-none outline-none font-bold text-slate-700 dark:text-slate-300 pr-4 cursor-pointer"
           >
             <option value="PENDING">Pending Only</option>
             <option value="APPROVED">Approved Only</option>
             <option value="REJECTED">Rejected Only</option>
             <option value="ALL">All Content</option>
           </select>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
         {loading ? (
           <div className="p-16 text-center text-slate-500 font-medium">Loading...</div>
         ) : content.length === 0 ? (
           <div className="p-16 text-center text-slate-500">
             <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-emerald-400" />
             <p className="text-xl font-bold text-slate-800 dark:text-slate-200">No {filter !== "ALL" ? filter.toLowerCase() : ""} content found.</p>
             <p>Everything is up to date.</p>
           </div>
         ) : (
           <div className="overflow-x-auto">
             <table className="w-full text-left whitespace-nowrap">
               <thead className="bg-slate-50 dark:bg-slate-950 text-slate-500 text-sm uppercase">
                 <tr>
                   <th className="px-6 py-4">Resource</th>
                   <th className="px-6 py-4">Status</th>
                   <th className="px-6 py-4">Uploader</th>
                   <th className="px-6 py-4">Date</th>
                   <th className="px-6 py-4 text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                 {content.map((res: Resource) => (
                   <tr key={res.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                     <td className="px-6 py-4">
                       <Link href={`/resource/${res.id}`} target="_blank" className="font-bold text-blue-600 hover:underline block max-w-[250px] truncate">{res.title}</Link>
                       <p className="text-xs text-slate-500 mt-1">{res.subject} • {res.unit}</p>
                     </td>
                     <td className="px-6 py-4">
                       <span className={`px-3 py-1 text-[11px] font-bold rounded-md uppercase tracking-wider ${
                         res.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                         res.status === 'REJECTED' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                         'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                       }`}>
                         {res.status}
                       </span>
                     </td>
                     <td className="px-6 py-4">
                       <p className="font-medium text-slate-800 dark:text-slate-200">{res.uploader.name}</p>
                       <span className="text-xs text-slate-500 font-bold">{res.uploader.role}</span>
                     </td>
                     <td className="px-6 py-4 text-slate-500 text-sm">
                       {new Date(res.createdAt).toLocaleDateString()}
                     </td>
                     <td className="px-6 py-4 text-right">
                       <div className="flex justify-end gap-2">
                         {res.status !== "APPROVED" && (
                           <button onClick={() => handleStatusUpdate(res.id, "APPROVED")} className="bg-emerald-100 hover:bg-emerald-200 text-emerald-700 px-3 py-1.5 rounded-lg flex items-center gap-1 text-sm font-bold transition-colors">
                             <Check className="w-4 h-4"/> Approve
                           </button>
                         )}
                         {res.status !== "REJECTED" && (
                           <button onClick={() => handleStatusUpdate(res.id, "REJECTED")} className="bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1.5 rounded-lg flex items-center gap-1 text-sm font-bold transition-colors">
                             <X className="w-4 h-4"/> Reject
                           </button>
                         )}
                       </div>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
         )}
      </div>
    </div>
  );
}
