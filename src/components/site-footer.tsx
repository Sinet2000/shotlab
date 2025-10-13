import { Send } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="space-y-1 text-sm text-zinc-400">
          <p className="font-semibold">SHOTLAB</p>
          <p>© {new Date().getFullYear()} SHOTLAB. Усі права захищено.</p>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <a
            href="https://t.me/thegirya"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 hover:opacity-80"
          >
            <Send className="h-4 w-4" /> @thegirya
          </a>
        </div>
      </div>
    </footer>
  );
}
