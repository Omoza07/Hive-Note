import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { BookA, GraduationCap, Upload, User, Trash2 } from "lucide-react";
import DeleteButton from "./DeleteButton";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  
  if (!session || !session.user) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      resources: {
        orderBy: { createdAt: "desc" }
      }
    }
  });

  if (!user) {
    redirect("/login");
  }

  const totalUpvotes = user.resources.reduce((acc: number, res: any) => acc + res.upvotes, 0);

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl animate-fade-in-up">
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden mb-8 p-8 md:p-12 relative">
         <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-600 to-blue-400 opacity-20 dark:opacity-40"></div>
         
         <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="w-32 h-32 rounded-full bg-blue-100 flex items-center justify-center border-4 border-white dark:border-slate-900 shadow-lg shrink-0">
               <User className="w-16 h-16 text-blue-600" />
            </div>
            <div className="text-center md:text-left pt-2">
               <h1 className="text-3xl font-black text-slate-900 dark:text-white">{user.name}</h1>
               <p className="text-slate-500 font-medium mt-1">{user.email}</p>
               
               <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 mt-6">
                 <div className="flex items-center gap-2">
                   <Upload className="w-5 h-5 text-blue-500" />
                   <span className="font-semibold text-slate-800 dark:text-slate-200">{user.resources.length}</span>
                   <span className="text-slate-500 text-sm">Uploads</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <BookA className="w-5 h-5 text-emerald-500" />
                   <span className="font-semibold text-slate-800 dark:text-slate-200">{totalUpvotes}</span>
                   <span className="text-slate-500 text-sm">Total Upvotes</span>
                 </div>
                 {user.role === "ADMIN" && (
                   <span className="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 px-3 py-1 rounded-full text-xs font-bold tracking-wider">
                     ADMIN
                   </span>
                 )}
               </div>
            </div>
         </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
          <GraduationCap className="w-6 h-6 text-blue-500" /> Your Uploaded Materials
        </h2>
        
        {user.resources.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-12 text-center shadow-sm">
             <p className="text-slate-500 mb-4 text-lg">You haven't uploaded any resources yet.</p>
             <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md">
               <Upload className="w-5 h-5" /> Upload Now
             </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {user.resources.map((res: any) => (
              <Link href={`/resource/${res.id}`} key={res.id} className="group block h-full">
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col h-full hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-700 hover:-translate-y-1 transition-all">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors leading-tight">
                    {res.title}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-1">
                    {res.subject} • {res.unit}
                  </p>
                  <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                       <span className="font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 rounded-lg">
                         +{res.upvotes}
                       </span>
                       <span className={`px-2 py-1 text-[10px] font-bold rounded-md uppercase tracking-wider ${
                         res.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                         res.status === 'REJECTED' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                         'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                       }`}>
                         {res.status}
                       </span>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="text-slate-400 text-xs">
                         {new Date(res.createdAt).toLocaleDateString()}
                       </span>
                       <DeleteButton id={res.id} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
