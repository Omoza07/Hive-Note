import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("query");
    const subject = searchParams.get("subject");
    const unit = searchParams.get("unit");
    
    // Construct the Prisma "where" clause based on filters
    const where: any = {};
    
    if (query) {
      where.title = { contains: query };
    }
    if (subject) {
      where.subject = { equals: subject };
    }
    if (unit) {
      where.unit = { equals: unit };
    }
    
    where.status = "APPROVED";

    const resources = await prisma.resource.findMany({
      where,
      include: {
        uploader: {
          select: { name: true, image: true }
        }
      },
      orderBy: [
        { upvotes: "desc" },
        { createdAt: "desc" },
      ],
    });

    return NextResponse.json(resources);
  } catch (error) {
    console.error("Resources fetch error:", error);
    return NextResponse.json(
      { message: "Failed to fetch resources" },
      { status: 500 }
    );
  }
}
