import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { BookA, Search } from "lucide-react";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; subject?: string; unit?: string }>;
}) {
  const { query, subject, unit } = await searchParams;

  const where: any = {};
  if (query) where.title = { contains: query };
  if (subject) where.subject = { equals: subject };
  if (unit) where.unit = { equals: unit };

  // Ensure only approved content is visible to students in search
  where.status = "APPROVED";

  const resources = await prisma.resource.findMany({
    where,
    orderBy: [{ upvotes: "desc" }, { createdAt: "desc" }],
    include: { uploader: { select: { name: true } } }
  });

  return (
    <div className="container mx-auto px-4 py-10 max-w-7xl animate-fade-in-up">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="w-full md:w-72 shrink-0 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-800 dark:text-slate-200">
              <Search className="w-5 h-5" /> Filters
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Search Title</label>
                <input name="query" defaultValue={query || ""} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="e.g. Midterm 1" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Subject</label>
                <input name="subject" defaultValue={subject || ""} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="e.g. Computer Science" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Unit/Topic</label>
                <input name="unit" defaultValue={unit || ""} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="e.g. Algorithms" />
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 mt-6">
                Apply Filters
              </button>
            </form>
          </div>
        </div>

        {/* Results */}
        <div className="flex-grow">
          <h1 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white flex items-center gap-3">
            Search Results <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 px-3 py-1 rounded-full text-lg font-medium">{resources.length}</span>
          </h1>

          {resources.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-16 text-center shadow-sm">
              <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-2">No resources found</h3>
              <p className="text-slate-500">Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources.map((res: any) => (
                <Link href={`/resource/${res.id}`} key={res.id} className="group block h-full">
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col h-full hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-700 hover:-translate-y-1 transition-all">
                    <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                      <BookA className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors leading-tight">
                      {res.title}
                    </h3>
                    <p className="text-slate-500 text-sm mb-4 line-clamp-1">
                      {res.subject} • {res.unit}
                    </p>
                    <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-sm">
                      <span className="text-slate-400 font-medium truncate pr-2">By {res.uploader.name}</span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 rounded-lg shrink-0">
                        +{res.upvotes}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
