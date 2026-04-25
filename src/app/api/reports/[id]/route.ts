import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, assignedTeamId, isUrgent, note } = body;

    const currentReport = await prisma.report.findUnique({
      where: { id }
    });

    if (!currentReport) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }

    const updateData: any = {};
    if (status !== undefined && status !== currentReport.status) {
      updateData.status = status;
      if (status === "مغلق" || status === "تم الإصلاح") {
        updateData.resolvedAt = new Date();
        if (status === "مغلق") updateData.closedAt = new Date();
      }
    }
    if (assignedTeamId !== undefined) updateData.assignedTeamId = assignedTeamId;
    if (isUrgent !== undefined) updateData.isUrgent = isUrgent;

    // Transaction for update and status history
    const result = await prisma.$transaction(async (tx) => {
      const updated = await tx.report.update({
        where: { id },
        data: updateData,
        include: { assignedTeam: true, recommendedTeam: true }
      });

      if (status !== undefined && status !== currentReport.status) {
        await tx.statusHistory.create({
          data: {
            reportId: id,
            oldStatus: currentReport.status,
            newStatus: status,
            note: note || null,
          }
        });
      }

      // If assigned team changed to a team, update team's active tasks count
      if (assignedTeamId && assignedTeamId !== currentReport.assignedTeamId) {
        // Decrease old team count if any
        if (currentReport.assignedTeamId) {
          await tx.team.update({
            where: { id: currentReport.assignedTeamId },
            data: { activeTasksCount: { decrement: 1 } }
          });
        }
        // Increase new team count
        await tx.team.update({
          where: { id: assignedTeamId },
          data: { activeTasksCount: { increment: 1 } }
        });
      }

      return updated;
    });

    return NextResponse.json({ success: true, report: result });
  } catch (error) {
    console.error("Error updating report:", error);
    return NextResponse.json({ error: "Failed to update report." }, { status: 500 });
  }
}
