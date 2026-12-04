import { createTextPdf } from "@/lib/pdf";

export function GET() {
  const pdf = createTextPdf("SkillKwiz Blog - Sample Article", [
    "Building practical skills for a changing workplace",
    "",
    "Learning works best when it is focused, consistent, and connected to real tasks.",
    "Choose one skill to improve, practice it in small steps, and use feedback to decide what to learn next.",
    "",
    "This is a sample article preview from the SkillKwiz blog.",
  ]);

  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=skillkwiz-blog-sample.pdf",
      "Cache-Control": "no-store",
    },
  });
}
