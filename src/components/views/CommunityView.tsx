"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

export default function CommunityView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <Reveal><h1 className="h1">{t("community.title")}</h1></Reveal>
        <Reveal>
          <p className="lead" style={{ marginTop: "1.5rem" }}>
            Junte-se à comunidade StarStudio Editor no Discord e compartilhe suas criações.
          </p>
          <a href="https://discord.gg/NFmkMKrwTH" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: "1.5rem", display: "inline-block" }}>
            Entrar no Discord
          </a>
        </Reveal>
      </div>
    </section>
  );
}
