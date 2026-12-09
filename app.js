const SPREADSHEET_ID = "1_jNphSUpHdi6q3WFXOlw-n6bHkKqqlWImJKnKRkhalg";
const SHEET_NAME = "Responses";

function normalizeLanguage(language) {
  const value = String(language || "English").trim().toLowerCase();

  if (value === "telugu" || value === "తెలుగు") return "Telugu";
  if (value === "hindi" || value === "हिन्दी" || value === "हिंदी") return "Hindi";

  return "English";
}

function submitAssessment(data) {
  if (!data || !data.participant || !data.answers) {
    throw new Error("Submission data is incomplete.");
  }

  const p = data.participant;

  if (!p.name || !p.email || !p.centre ||
      p.years === "" || p.years === null || !p.reflectionDate) {
    throw new Error("Please complete all participant details.");
  }

  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  const questionIds = [
    "1.1", "1.2", "1.3", "1.4", "1.5",
    "2.1", "2.2", "2.3", "2.4", "2.5",
    "3.1", "3.2", "3.3", "3.4", "3.5",
    "4.1", "5.1", "5.2"
  ];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Submission Date",
      "Language",
      "Preceptor Name",
      "Email Address",
      "Centre / Zone",
      "Years as Preceptor",
      "Date of Reflection",
      ...questionIds.map(id => "Q" + id)
    ]);
  }

  const row = [
    new Date(),
    normalizeLanguage(data.language),
    p.name,
    p.email,
    p.centre,
    p.years,
    p.reflectionDate,
    ...questionIds.map(id => data.answers[id] || "")
  ];

  sheet.appendRow(row);

  return {
    success: true,
    message: "Your self-reflection assessment has been submitted successfully."
  };
}