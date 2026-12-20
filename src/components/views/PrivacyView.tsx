"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

export default function PrivacyView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <Reveal><h1 className="h1">{t("privacy.title")}</h1></Reveal>
        <Reveal>
          <p className="text-muted" style={{ marginTop: "1.5rem" }}>
            Sua privacidade é importante. Este site não coleta dados pessoais.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
