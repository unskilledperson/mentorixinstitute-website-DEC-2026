import type { Metadata } from "next";
import { DivisionsIndexAnimated } from "@/components/divisions/DivisionsIndexAnimated";

export const metadata: Metadata = {
  title: "Six Core Services",
  description:
    "Explore all six specialist services at Mentorix Institute Dubai: University Admissions, Attestation & Equivalency, Language & Study Abroad, Professional & Corporate Courses, Logistics Training, and School Tuition (Grades 7–12).",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Six Core Services | Mentorix Institute",
    description:
      "Explore all six specialist services at Mentorix Institute Dubai: University Admissions, Attestation & Equivalency, Language & Study Abroad, Professional & Corporate Courses, Logistics Training, and School Tuition.",
    url: "/services",
    images: ["/images/og-cover.png"],
  },
};

export default function ServicesIndexPage() {
  return <DivisionsIndexAnimated />;
}
