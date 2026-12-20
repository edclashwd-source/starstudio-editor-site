import Link from "next/link";
import { useT } from "@/lib/useT";

export default function Footer() {
  const t = useT();
  return (
    <footer className="border-t border-border mt-auto">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p>© {new Date().getFullYear()} StarStudio Editor. Todos os direitos reservados.</p>
        <div className="flex gap-4">
          <Link href="/privacy/" className="hover:text-text">Privacy</Link>
          <Link href="/terms/" className="hover:text-text">Terms</Link>
          <Link href="/support/" className="hover:text-text">Support</Link>
        </div>
      </div>
    </footer>
  );
}
