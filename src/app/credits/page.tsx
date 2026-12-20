import type { Metadata } from "next";
import CreditsView from "@/components/views/CreditsView";

export const metadata: Metadata = { title: "Credits" };

export default function Page() {
  return <CreditsView />;
}
