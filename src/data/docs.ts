export interface Doc {
  slug: string;
  title: string;
  description: string;
  content: string;
}

export const docs: Doc[] = [
  { slug: "getting-started", title: "Getting Started", description: "Como começar", content: "<p>Bem-vindo ao StarStudio Editor.</p>" },
  { slug: "editor", title: "Editor", description: "Guia do editor", content: "<p>O editor visual permite criar cenas.</p>" },
];
