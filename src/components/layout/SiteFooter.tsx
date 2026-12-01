import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-ink text-stone">
      <div className="shell flex items-center justify-between gap-4 py-4">
        <p className="text-sm text-haze">© {site.copyrightYear} {site.name}</p>
        <Link href="/#contact" className="link inline-flex min-h-11 items-center">
          Contact
        </Link>
      </div>
    </footer>
  );
}
