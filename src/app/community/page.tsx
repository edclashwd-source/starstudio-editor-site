import type { Metadata } from "next";
import CommunityView from "@/components/views/CommunityView";

export const metadata: Metadata = { title: "Comunidade" };

export default function Page() {
  return <CommunityView />;
}
