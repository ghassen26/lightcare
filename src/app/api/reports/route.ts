import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateTicketNumber } from "@/lib/ticketNumber";
import { calculatePriority } from "@/lib/priorityEngine";

function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371e3; // metres
  const p1 = lat1 * Math.PI/180;
  const p2 = lat2 * Math.PI/180;
  const dp = (lat2-lat1) * Math.PI/180;
  const dl = (lon2-lon1) * Math.PI/180;

  const a = Math.sin(dp/2) * Math.sin(dp/2) +
            Math.cos(p1) * Math.cos(p2) *
            Math.sin(dl/2) * Math.sin(dl/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { problemType, lat, lng, approximateAddress, description, phone, imageUrl, citizenName, zone, mainRoad, nearSchoolOrHospital } = body;

    if (!problemType || typeof lat !== "number" || typeof lng !== "number") {
      return NextResponse.json({ error: "الحقول الإلزامية مفقودة." }, { status: 400 });
    }

    const activeReports = await prisma.report.findMany({
      where: {
        status: { notIn: ["مغلق", "مرفوض / خارج الاختصاص"] },
        problemType: problemType,
      }
    });

    let relatedReports = [];
    for (const r of activeReports) {
      if (getDistance(lat, lng, r.lat, r.lng) < 100) {
        relatedReports.push(r);
      }
    }

    const duplicateCount = relatedReports.length + 1;

    const priorityData = calculatePriority({
      problemType,
      mainRoad,
      nearSchoolOrHospital,
      duplicateCount,
    });

    const ticketNumber = await generateTicketNumber();

    const report = await prisma.report.create({
      data: {
        ticketNumber,
        problemType,
        lat,
        lng,
        approximateAddress: approximateAddress ?? null,
        description: description ?? null,
        phone: phone ?? null,
        imageUrl: imageUrl ?? null,
        citizenName: citizenName ?? null,
        zone: zone ?? null,
        mainRoad: mainRoad ?? false,
        nearSchoolOrHospital: nearSchoolOrHospital ?? false,
        duplicateCount,
        priorityScore: priorityData.priorityScore,
        severityLevel: priorityData.severityLevel,
        isUrgent: priorityData.isUrgent,
      },
    });

    if (relatedReports.length > 0) {
      await prisma.report.updateMany({
        where: { id: { in: relatedReports.map(r => r.id) } },
        data: { 
          duplicateCount, 
          priorityScore: priorityData.priorityScore, 
          severityLevel: priorityData.severityLevel, 
          isUrgent: priorityData.isUrgent 
        }
      });
    }

    return NextResponse.json({ success: true, ticketNumber, report }, { status: 201 });
  } catch (error) {
    console.error("Report creation error:", error);
    return NextResponse.json({ error: "حدث خطأ أثناء تسجيل البلاغ." }, { status: 500 });
  }
}

export async function GET() {
  try {
    const reports = await prisma.report.findMany({
      orderBy: { createdAt: "desc" },
      include: { assignedTeam: true, recommendedTeam: true, statusHistory: true }
    });
    return NextResponse.json({ reports });
  } catch (error) {
    console.error("Reports fetch error:", error);
    return NextResponse.json({ error: "حدث خطأ أثناء جلب البلاغات." }, { status: 500 });
  }
}
