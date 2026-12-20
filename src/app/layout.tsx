import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/context/LangContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "StarStudio Editor — Sua criatividade. Seu mundo. Seu jogo.",
    template: "%s | StarStudio Editor",
  },
  description:
    "StarStudio Editor é uma ferramenta para criar jogos 2D diretamente pelo Android, com ferramentas visuais, programação e inteligência artificial.",
  metadataBase: new URL("https://starstudio.web.app"),
  openGraph: {
    type: "website",
    url: "https://starstudio.web.app",
    title: "StarStudio Editor",
    description: "Crie jogos 2D diretamente pelo seu Android.",
    siteName: "StarStudio Editor",
    locale: "pt_BR",

  },
  twitter: { card: "summary_large_image", title: "StarStudio Editor", description: "Crie jogos 2D diretamente pelo seu Android." },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LangProvider>
          <a href="#main" className="skip">Pular para o conteúdo</a>
          <Navbar />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
