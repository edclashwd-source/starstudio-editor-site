"use client";
import Link from "next/link";
import { useLang } from "@/context/LangContext";
import LangSwitcher from "@/components/LangSwitcher";
import CubeLogo from "@/components/CubeLogo";

const nav = [
  { href: "/", label: "Home" },
  { href: "/tools/", label: "Tools" },
  { href: "/features/", label: "Features" },
  { href: "/docs/", label: "Docs" },
  { href: "/community/", label: "Community" },
  { href: "/download/", label: "Download" },
];

export default function Navbar() {
  const { t } = useLang();
  return (
    <header className="border-b border-border sticky top-0 bg-bg/80 backdrop-blur z-50">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <CubeLogo />
          <span>StarStudio Editor</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm hover:text-accent transition">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LangSwitcher />
        </div>
      </div>
    </header>
  );
}
