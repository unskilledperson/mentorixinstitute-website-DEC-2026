"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "@/components/EnquiryForm";

export function EnquiryFormFromParams() {
  const searchParams = useSearchParams();
  const preselected =
    searchParams.get("service") ?? searchParams.get("division") ?? "";

  return <EnquiryForm key={preselected} defaultDivision={preselected} />;
}
