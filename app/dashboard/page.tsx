import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { BookA, BookOpen, Star, Upload, User } from "lucide-react";
import ContentApproval from "@/components/ContentApproval";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  
  if (!session || !session.user) {
    redirect("/login");
  }

  const recentResources = await prisma.resource.findMany({
    where: { status: "APPROVED" },
    take: 10,
    orderBy: { createdAt: "desc" },
    include: { uploader: { select: { name: true } } }
  });

  const topResources = await prisma.resource.findMany({
    where: { status: "APPROVED" },
    take: 5,
    orderBy: { upvotes: "desc" },
  });

  const myUploads = await prisma.resource.findMany({
    where: { uploaderId: session.user.id },
    take: 5,
    orderBy: { createdAt: "desc" },
  });

  const roleName = session.user.role === "ADMIN" ? "Admin" 
                 : session.user.role === "FACULTY" ? "Faculty" 
                 : "Student";

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Welcome {roleName}, {session.user.name?.split(' ')[0]}!
          </h1>
          <p className="text-slate-500 mt-2">Here's what's happening in your network today.</p>
        </div>
        <Link href="/upload" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2">
          <Upload className="w-4 h-4" /> Upload Note
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800 dark:text-slate-200">
            <BookOpen className="w-5 h-5 text-blue-500" /> Recent Uploads
          </h2>
          
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
            {recentResources.length === 0 ? (
              <div className="p-12 text-center text-slate-500">
                No resources uploaded yet. Be the first!
              </div>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentResources.map((res: any) => (
                  <li key={res.id}>
                    <Link href={`/resource/${res.id}`} className="block p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-400 mb-1">{res.title}</h3>
                          <div className="flex items-center gap-3 text-sm text-slate-500">
                            <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 px-2.5 py-0.5 rounded-full font-medium text-xs">
                              {res.subject} • {res.unit}
                            </span>
                            <span>Uploaded by {res.uploader.name}</span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-lg">
                            +{res.upvotes}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800 dark:text-slate-200 mt-12">
            <User className="w-5 h-5 text-indigo-500" /> My Recent Uploads
          </h2>
          
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
            {myUploads.length === 0 ? (
              <div className="p-12 text-center text-slate-500">
                You haven't uploaded anything yet.
              </div>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {myUploads.map((res: any) => (
                  <li key={res.id}>
                    <Link href={`/resource/${res.id}`} className="block p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1">{res.title}</h3>
                          <div className="flex items-center gap-3 text-sm text-slate-500">
                            <span className="bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 px-2.5 py-0.5 rounded-full font-medium text-xs">
                              {res.subject} • {res.unit}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                           <span className={`px-2 py-1 text-[10px] font-bold rounded-md uppercase tracking-wider ${
                             res.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                             res.status === 'REJECTED' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                             'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                           }`}>
                             {res.status}
                           </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800 dark:text-slate-200">
            <Star className="w-5 h-5 text-amber-500" /> Top Rated
          </h2>
          
          <div className="bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
             {topResources.length === 0 ? (
                <p className="text-center text-slate-500 py-4">Nothing here yet</p>
             ) : (
                <div className="space-y-4">
                  {topResources.map((res: any) => (
                    <Link href={`/resource/${res.id}`} key={res.id} className="block group">
                      <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                         <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                           <BookA className="w-6 h-6" />
                         </div>
                         <div className="overflow-hidden">
                           <p className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 truncate">{res.title}</p>
                           <p className="text-xs text-slate-500 mt-1">{res.subject} • {res.upvotes} votes</p>
                         </div>
                      </div>
                    </Link>
                  ))}
                </div>
             )}
          </div>
        </div>
      </div>

      {session.user.role === "FACULTY" && (
        <ContentApproval />
      )}
    </div>
  );
}
