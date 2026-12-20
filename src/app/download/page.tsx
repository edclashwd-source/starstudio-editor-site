import type { Metadata } from "next";
import DownloadView from "@/components/views/DownloadView";

export const metadata: Metadata = { title: "Download" };

export default function Page() {
  return <DownloadView />;
}
