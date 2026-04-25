-- CreateTable
CREATE TABLE "Team" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "teamName" TEXT NOT NULL,
    "teamCode" TEXT NOT NULL,
    "vehicleCode" TEXT,
    "driverName" TEXT,
    "technicianName" TEXT,
    "zone" TEXT,
    "status" TEXT NOT NULL DEFAULT 'متاح',
    "activeTasksCount" INTEGER NOT NULL DEFAULT 0,
    "phone" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "StatusHistory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reportId" TEXT NOT NULL,
    "oldStatus" TEXT,
    "newStatus" TEXT NOT NULL,
    "changedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "note" TEXT,
    CONSTRAINT "StatusHistory_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "Report" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Report" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ticketNumber" TEXT NOT NULL,
    "problemType" TEXT NOT NULL,
    "lat" REAL NOT NULL,
    "lng" REAL NOT NULL,
    "approximateAddress" TEXT,
    "description" TEXT,
    "phone" TEXT,
    "imageUrl" TEXT,
    "status" TEXT NOT NULL DEFAULT 'تم الاستلام',
    "priority" TEXT NOT NULL DEFAULT 'pending_review',
    "department" TEXT NOT NULL DEFAULT 'public_lighting',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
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
    "resolvedAt" DATETIME,
    "closedAt" DATETIME,
    CONSTRAINT "Report_assignedTeamId_fkey" FOREIGN KEY ("assignedTeamId") REFERENCES "Team" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Report_recommendedTeamId_fkey" FOREIGN KEY ("recommendedTeamId") REFERENCES "Team" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Report" ("approximateAddress", "createdAt", "department", "description", "id", "imageUrl", "lat", "lng", "phone", "priority", "problemType", "status", "ticketNumber", "updatedAt") SELECT "approximateAddress", "createdAt", "department", "description", "id", "imageUrl", "lat", "lng", "phone", "priority", "problemType", "status", "ticketNumber", "updatedAt" FROM "Report";
DROP TABLE "Report";
ALTER TABLE "new_Report" RENAME TO "Report";
CREATE UNIQUE INDEX "Report_ticketNumber_key" ON "Report"("ticketNumber");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Team_teamCode_key" ON "Team"("teamCode");
