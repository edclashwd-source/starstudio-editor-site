import type { Metadata } from "next";
import TermsView from "@/components/views/TermsView";

export const metadata: Metadata = { title: "Terms" };

export default function Page() {
  return <TermsView />;
}
