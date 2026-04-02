import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { value } = await req.json(); // 1 for upvote, -1 for downvote

    if (value !== 1 && value !== -1) {
      return NextResponse.json({ message: "Invalid vote value" }, { status: 400 });
    }

    const userId = session.user.id;
    const { id: resourceId } = await params;

    const existingVote = await prisma.vote.findUnique({
      where: {
        userId_resourceId: {
          userId,
          resourceId,
        },
      },
    });

    if (existingVote) {
      if (existingVote.value === value) {
        // User un-voting
        await prisma.vote.delete({
          where: { id: existingVote.id }
        });
        
        const updateField = value === 1 ? { upvotes: { decrement: 1 } } : { downvotes: { decrement: 1 } };
        await prisma.resource.update({
          where: { id: resourceId },
          data: updateField
        });

        return NextResponse.json({ message: "Vote removed" });
      } else {
        // Changed vote
        await prisma.vote.update({
          where: { id: existingVote.id },
          data: { value }
        });

        const updateData = value === 1 
          ? { upvotes: { increment: 1 }, downvotes: { decrement: 1 } }
          : { upvotes: { decrement: 1 }, downvotes: { increment: 1 } };

        const updatedResource = await prisma.resource.update({
          where: { id: resourceId },
          data: updateData
        });

        // Flag content logic (if downvotes >= 3, flag it)
        if (updatedResource.downvotes >= 3) {
            await prisma.resource.update({
                where: { id: resourceId },
                data: { flagged: true }
            })
        }

        return NextResponse.json({ message: "Vote changed" });
      }
    } else {
      // New vote
      await prisma.vote.create({
        data: {
          userId,
          resourceId,
          value,
        },
      });

      const updateField = value === 1 ? { upvotes: { increment: 1 } } : { downvotes: { increment: 1 } };
      const updatedResource = await prisma.resource.update({
        where: { id: resourceId },
        data: updateField
      });

      if (updatedResource.downvotes >= 3) {
        await prisma.resource.update({
            where: { id: resourceId },
            data: { flagged: true }
        })
      }

      return NextResponse.json({ message: "Vote created" });
    }
  } catch (error) {
    console.error("Vote error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
