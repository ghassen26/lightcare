import { prisma } from "../src/lib/prisma";

async function main() {
  console.log("Seeding teams...");

  const teams = [
    { teamName: "فريق 1", teamCode: "T-001", zone: "وسط المدينة", driverName: "أحمد الماجري", technicianName: "سامي الطرابلسي" },
    { teamName: "فريق 2", teamCode: "T-002", zone: "ساقية الزيت", driverName: "خليل الغربي", technicianName: "نزار الفقي" },
    { teamName: "فريق 3", teamCode: "T-003", zone: "طريق المطار", driverName: "محمد كمون", technicianName: "ياسين العياري" },
    { teamName: "فريق 4", teamCode: "T-004", zone: "تدخل عام", driverName: "رضا الجربي", technicianName: "زياد الشريف" },
  ];

  for (const team of teams) {
    await prisma.team.upsert({
      where: { teamCode: team.teamCode },
      update: {},
      create: team,
    });
  }

  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
