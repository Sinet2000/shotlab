import { Phone, Instagram, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 grid gap-6 sm:grid-cols-2">
        <div className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <p className="font-semibold">SHOTLAB</p>
          <p>© {new Date().getFullYear()} SHOTLAB. Усі права захищено.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <a
            href="tel:+380000000000"
            className="inline-flex items-center gap-2 hover:opacity-80"
          >
            <Phone className="h-4 w-4" /> +38 (000) 000-00-00
          </a>
          <a
            href="mailto:hello@shotlab.example"
            className="inline-flex items-center gap-2 hover:opacity-80"
          >
            <Mail className="h-4 w-4" /> hello@shotlab.example
          </a>
          <a
            href="https://instagram.com/shotlab"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 hover:opacity-80"
          >
            <Instagram className="h-4 w-4" /> Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
