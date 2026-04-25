-- CreateTable
CREATE TABLE "Report" (
    "id" TEXT NOT NULL,
    "ticketNumber" TEXT NOT NULL,
    "problemType" TEXT NOT NULL,
    "lat" DOUBLE PRECISION NOT NULL,
    "lng" DOUBLE PRECISION NOT NULL,
    "approximateAddress" TEXT,
    "description" TEXT,
    "phone" TEXT,
    "imageUrl" TEXT,
    "status" TEXT NOT NULL DEFAULT 'تم الاستلام',
    "priority" TEXT NOT NULL DEFAULT 'pending_review',
    "department" TEXT NOT NULL DEFAULT 'public_lighting',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "citizenName" TEXT,
    "zone" TEXT,
    "duplicateCount" INTEGER NOT NULL DEFAULT 1,
    "priorityScore" INTEGER NOT NULL DEFAULT 15,
    "severityLevel" TEXT NOT NULL DEFAULT 'Low',
    "isUrgent" BOOLEAN NOT NULL DEFAULT false,
    "assignedTeamId" TEXT,
    "recommendedTeamId" TEXT,
    "mainRoad" BOOLEAN NOT NULL DEFAULT false,
    "nearSchoolOrHospital" BOOLEAN NOT NULL DEFAULT false,
    "resolvedAt" TIMESTAMP(3),
    "closedAt" TIMESTAMP(3),

    CONSTRAINT "Report_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Team" (
    "id" TEXT NOT NULL,
    "teamName" TEXT NOT NULL,
    "teamCode" TEXT NOT NULL,
    "vehicleCode" TEXT,
    "driverName" TEXT,
    "technicianName" TEXT,
    "zone" TEXT,
    "status" TEXT NOT NULL DEFAULT 'متاح',
    "activeTasksCount" INTEGER NOT NULL DEFAULT 0,
    "phone" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Team_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StatusHistory" (
    "id" TEXT NOT NULL,
    "reportId" TEXT NOT NULL,
    "oldStatus" TEXT,
    "newStatus" TEXT NOT NULL,
    "changedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "note" TEXT,

    CONSTRAINT "StatusHistory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Report_ticketNumber_key" ON "Report"("ticketNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Team_teamCode_key" ON "Team"("teamCode");

-- AddForeignKey
ALTER TABLE "Report" ADD CONSTRAINT "Report_assignedTeamId_fkey" FOREIGN KEY ("assignedTeamId") REFERENCES "Team"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Report" ADD CONSTRAINT "Report_recommendedTeamId_fkey" FOREIGN KEY ("recommendedTeamId") REFERENCES "Team"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StatusHistory" ADD CONSTRAINT "StatusHistory_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "Report"("id") ON DELETE CASCADE ON UPDATE CASCADE;
