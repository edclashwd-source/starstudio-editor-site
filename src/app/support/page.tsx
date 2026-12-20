import type { Metadata } from "next";
import SupportView from "@/components/views/SupportView";

export const metadata: Metadata = { title: "Support" };

export default function Page() {
  return <SupportView />;
}
