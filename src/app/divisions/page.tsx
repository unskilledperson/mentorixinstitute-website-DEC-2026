import type { Metadata } from "next";
import { DivisionsIndexAnimated } from "@/components/divisions/DivisionsIndexAnimated";

export const metadata: Metadata = {
  title: "Six Divisions of Excellence",
  description:
    "Explore all six specialist divisions at Mentorix Institute Dubai: University Admissions, Attestation & Equivalency, Language & Study Abroad, Professional & Corporate Courses, Logistics Training, and School Tuition (Grades 7–12).",
  alternates: {
    canonical: "/divisions",
  },
};

export default function DivisionsIndexPage() {
  return <DivisionsIndexAnimated />;
}
