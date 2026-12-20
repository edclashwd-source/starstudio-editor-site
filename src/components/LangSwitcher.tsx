"use client";
import { useLang } from "@/context/LangContext";

const langs = [
  { code: "pt" as const, label: "PT" },
  { code: "en" as const, label: "EN" },
  { code: "es" as const, label: "ES" },
];

export default function LangSwitcher() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center gap-1 rounded-lg border border-border p-1">
      {langs.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={`px-2 py-1 text-xs font-semibold rounded-md transition ${lang === l.code ? "bg-accent text-white" : "text-muted hover:text-text"}`}
          aria-label={l.label}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
