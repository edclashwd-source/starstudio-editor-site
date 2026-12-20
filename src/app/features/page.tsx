import type { Metadata } from "next";
import FeaturesView from "@/components/views/FeaturesView";

export const metadata: Metadata = { title: "Diferenciais" };

export default function Page() {
  return <FeaturesView />;
}
