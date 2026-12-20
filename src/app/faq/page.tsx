import type { Metadata } from "next";
import FaqView from "@/components/views/FaqView";

export const metadata: Metadata = { title: "Faq" };

export default function Page() {
  return <FaqView />;
}
