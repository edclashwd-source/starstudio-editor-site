"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

export default function TermsView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <Reveal><h1 className="h1">{t("terms.title")}</h1></Reveal>
        <Reveal>
          <p className="text-muted" style={{ marginTop: "1.5rem" }}>
            Termos de uso do StarStudio Editor.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
