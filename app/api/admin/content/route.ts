import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "FACULTY") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const url = new URL(req.url);
  const statusParam = url.searchParams.get("status");
  
  const whereClause: any = {};
  if (statusParam && statusParam !== "ALL") {
    whereClause.status = statusParam;
  }

  const content = await prisma.resource.findMany({
    where: whereClause,
    include: { uploader: { select: { name: true, email: true, role: true } } },
    orderBy: { createdAt: "desc" }
  });
  return NextResponse.json(content);
}
