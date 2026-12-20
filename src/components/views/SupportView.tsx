"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

export default function SupportView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <Reveal><h1 className="h1">{t("support.title")}</h1></Reveal>
        <Reveal>
          <p className="lead" style={{ marginTop: "1.5rem" }}>
            Precisa de ajuda? Entre em contato ou visite o Discord.
          </p>
          <a href="https://discord.gg/NFmkMKrwTH" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: "1.5rem", display: "inline-block" }}>
            Discord
          </a>
        </Reveal>
      </div>
    </section>
  );
}
