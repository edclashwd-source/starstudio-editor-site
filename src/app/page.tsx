import type { Metadata } from "next";
import HomeView from "@/components/views/HomeView";

export const metadata: Metadata = {
  title: "StarStudio Editor — Sua criatividade. Seu mundo. Seu jogo.",
  description: "Crie jogos 2D diretamente pelo seu Android, com ferramentas visuais, programação e inteligência artificial.",
};

export default function Page() {
  return <HomeView />;
}
