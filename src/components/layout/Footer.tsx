import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS } from "@/lib/navigation";
import { COMPANY, SOCIAL } from "@/lib/indri-content";
import { ASSETS } from "@/lib/assets";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-4 lg:px-10">
        <div className="space-y-4 lg:col-span-2">
          <Image
            src={ASSETS.logo}
            alt="Indri"
            width={140}
            height={48}
            className="h-10 w-auto object-contain"
          />
          <p className="max-w-md text-sm leading-relaxed text-white/45">
            {COMPANY.fullName}. {COMPANY.tagline}. Enjoy responsibly — must be
            of legal drinking age.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-2 text-sm text-white/50">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-gold">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-2 text-sm text-white/45">
          <Link href="/contact" className="block hover:text-gold">
            Contact us
          </Link>
          <Link href="/stores" className="block hover:text-gold">
            Store locator
          </Link>
          <a
            href={SOCIAL.instagram}
            className="block hover:text-gold"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <p className="pt-4 text-[10px] uppercase tracking-[0.3em] text-white/25">
            © {new Date().getFullYear()} {COMPANY.producer}
          </p>
        </div>
      </div>
    </footer>
  );
}
