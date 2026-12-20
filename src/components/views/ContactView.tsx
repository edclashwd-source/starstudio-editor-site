"use client";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

export default function ContactView() {
  const t = useT();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "600px" }}>
        <Reveal><h1 className="h1">{t("contact.title")}</h1></Reveal>
        <Reveal>
          <form className="card" style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }} onSubmit={(e) => e.preventDefault()}>
            <input className="input" placeholder="Nome" />
            <input className="input" type="email" placeholder="E-mail" />
            <textarea className="input" rows={5} placeholder="Mensagem" />
            <button className="btn btn-primary" type="submit">Enviar</button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
