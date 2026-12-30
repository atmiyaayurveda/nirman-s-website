import { notFound } from "next/navigation";
import { FEATURES } from "@/data/features";

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  if (!FEATURES.partnerProgramme) notFound();
  return children;
}
