import {
  Award,
  BookOpen,
  Building2,
  Compass,
  FileCheck2,
  GraduationCap,
  Laptop,
} from "lucide-react";
import type { ServiceItem } from "@/lib/content";

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceItem["icon"];
  className?: string;
}) {
  switch (name) {
    case "graduation-cap":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
    case "building":
      return <Building2 className={className} aria-hidden="true" />;
    case "book-open":
      return <BookOpen className={className} aria-hidden="true" />;
    case "file-check":
      return <FileCheck2 className={className} aria-hidden="true" />;
    case "award":
      return <Award className={className} aria-hidden="true" />;
    case "laptop":
      return <Laptop className={className} aria-hidden="true" />;
  }
}
