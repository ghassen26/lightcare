export function calculatePriority(report: {
  problemType: string;
  mainRoad?: boolean;
  nearSchoolOrHospital?: boolean;
  duplicateCount?: number;
}) {
  let score = 15; // default Low
  let severityLevel = "Low";
  let isUrgent = false;

  const type = report.problemType;

  // Base rules by type
  if (type === "كابل مكشوف") {
    score = 90;
    severityLevel = "Critical";
    isUrgent = true;
  } else if (type === "عمود ساقط" || type === "عمود متضرر خطير") {
    score = 90;
    severityLevel = "Critical";
    isUrgent = true;
  } else if (type === "ظلام كامل" || type.includes("شارع مظلم كامل")) {
    if (report.mainRoad) {
      score = 90;
      severityLevel = "Critical";
      isUrgent = true;
    } else {
      score = 75;
      severityLevel = "High";
    }
  } else if (type === "مصابيح معطلة" || type.includes("مصباح معطل")) {
    score = 40;
    severityLevel = "Medium";
  }

  // Modifiers
  if (report.nearSchoolOrHospital && score < 90) {
    score += 20;
    if (score >= 75) severityLevel = "High";
    if (score >= 90) {
      score = 90;
      severityLevel = "Critical";
      isUrgent = true;
    }
  }

  // Duplicates rule
  if (report.duplicateCount && report.duplicateCount > 10) {
    score = 90;
    severityLevel = "Critical";
    isUrgent = true;
  } else if (report.duplicateCount && report.duplicateCount > 5 && score < 75) {
    score = 75;
    severityLevel = "High";
  }

  // Normalize mapping (snap to standard levels if preferred, but keeping exact score is nice too)
  if (score >= 90) {
    score = 90;
    severityLevel = "Critical";
    isUrgent = true;
  } else if (score >= 75) {
    score = 75;
    severityLevel = "High";
  } else if (score >= 40) {
    score = 40;
    severityLevel = "Medium";
  } else {
    score = 15;
    severityLevel = "Low";
  }

  return { priorityScore: score, severityLevel, isUrgent };
}
