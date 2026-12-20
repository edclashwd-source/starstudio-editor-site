import type { Metadata } from "next";
import ChangelogView from "@/components/views/ChangelogView";

export const metadata: Metadata = { title: "Changelog" };

export default function Page() {
  return <ChangelogView />;
}
