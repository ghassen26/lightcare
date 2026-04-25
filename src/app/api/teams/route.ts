import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const teams = await prisma.team.findMany({
      include: {
        assignedReports: {
          where: { status: { notIn: ["مغلق", "تم الإصلاح", "مرفوض / خارج الاختصاص"] } }
        }
      }
    });
    return NextResponse.json({ teams });
  } catch (error) {
    console.error("Error fetching teams:", error);
    return NextResponse.json({ error: "Failed to fetch teams." }, { status: 500 });
  }
}
