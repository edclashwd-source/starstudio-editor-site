"use client";
import { useState, useEffect } from "react";
import { useT } from "@/lib/useT";
import Reveal from "@/components/Reveal";

export default function AdminView() {
  const t = useT();
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch("/api/site")
      .then((r) => r.json())
      .then((d) => setContent(d.content || ""))
      .catch(() => {});
  }, []);

  async function save() {
    setStatus("Saving...");
    const res = await fetch("/api/site", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
    setStatus(res.ok ? "Saved!" : "Error");
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "900px" }}>
        <Reveal><h1 className="h1">{t("admin.title")}</h1></Reveal>
        <Reveal>
          <div style={{ marginTop: "2rem" }}>
            <textarea
              className="input"
              rows={20}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{ width: "100%", fontFamily: "monospace" }}
            />
            <button className="btn btn-primary" style={{ marginTop: "1rem" }} onClick={save}>
              {t("admin.save")}
            </button>
            <span style={{ marginLeft: "1rem" }}>{status}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
