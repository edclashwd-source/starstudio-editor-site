import type { Metadata } from "next";
import DocsIndexView from "@/components/views/DocsIndexView";

export const metadata: Metadata = { title: "Documentação" };

export default function Page() {
  return <DocsIndexView />;
}
