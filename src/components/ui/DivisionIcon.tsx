import {
  BookOpenCheck,
  BriefcaseBusiness,
  FileCheck2,
  GraduationCap,
  Languages,
  Ship,
} from "lucide-react";

const ICON_MAP = {
  "01": GraduationCap,
  "02": FileCheck2,
  "03": Languages,
  "04": BriefcaseBusiness,
  "05": Ship,
  "06": BookOpenCheck,
} as const;

export function DivisionIcon({
  number,
  className = "h-5 w-5",
}: {
  number: string;
  className?: string;
}) {
  const Icon =
    ICON_MAP[number as keyof typeof ICON_MAP] ?? GraduationCap;
  return <Icon className={className} aria-hidden="true" />;
}
