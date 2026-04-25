import { prisma } from "./prisma";

/**
 * Generates a unique ticket number like LC-2026-0001
 */
export async function generateTicketNumber(): Promise<string> {
  const year = new Date().getFullYear();
  const prefix = `LC-${year}-`;

  const count = await prisma.report.count({
    where: {
      ticketNumber: {
        startsWith: prefix,
      },
    },
  });

  const seq = String(count + 1).padStart(4, "0");
  return `${prefix}${seq}`;
}
