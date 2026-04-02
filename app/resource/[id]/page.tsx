import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { BookOpen, User } from "lucide-react";
import VoteButtons from "@/components/VoteButtons";

export default async function ResourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const resource = await prisma.resource.findUnique({
    where: { id },
    include: { uploader: { select: { name: true } } }
  });

  if (!resource) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl animate-fade-in-up">
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden mb-8">
        <div className="p-8 md:p-10 flex flex-col md:flex-row items-start justify-between gap-6 border-b border-slate-100 dark:border-slate-800">
          <div>
             <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4">
               {resource.title}
             </h1>
             <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
               <span className="flex items-center gap-1 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 px-3 py-1 rounded-full font-medium">
                 <BookOpen className="w-4 h-4" /> {resource.subject}
               </span>
               <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full font-medium">
                 Unit: {resource.unit}
               </span>
               <span className="flex items-center gap-1">
                 <User className="w-4 h-4" /> Uploaded by {resource.uploader.name}
               </span>
               <span>• {new Date(resource.createdAt).toLocaleDateString()}</span>
             </div>
          </div>
          <div className="shrink-0 flex flex-col items-center gap-2">
             <span className="text-xs uppercase font-bold tracking-wider text-slate-400">VOTE</span>
             <VoteButtons resourceId={resource.id} initialUpvotes={resource.upvotes} initialDownvotes={resource.downvotes} />
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-950 p-4 md:p-8">
           <div className="w-full aspect-[1/1.4] md:aspect-[16/10] bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-inner">
             <iframe src={resource.filePath} className="w-full h-full" title={resource.title} />
           </div>
        </div>
      </div>
    </div>
  )
}
