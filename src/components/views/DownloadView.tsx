"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

export default function DownloadView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <Reveal><h1 className="h1">{t("download.title")}</h1></Reveal>
        <Reveal>
          <p className="lead" style={{ marginTop: "1.5rem" }}>
            Baixe o StarStudio Editor para Android e comece a criar seus jogos.
          </p>
          <a href="https://studiosurvive.itch.io/starstudio-editor" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: "1.5rem", display: "inline-block" }}>
            Download no Itch.io
          </a>
        </Reveal>
      </div>
    </section>
  );
}
