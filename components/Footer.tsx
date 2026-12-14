import Link from "next/link";
import { Mail, MapPin, Phone, Leaf } from "lucide-react";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 bg-olive-dark text-ivory/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="flex items-center gap-2 font-serif text-2xl text-ivory"><Leaf className="h-5 w-5 text-gold-light" aria-hidden />{site.name}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">A fictional concept brand. All business names, prices, addresses and reviews on this site are demo content.</p>
        </div>
        <nav aria-label="Footer">
          <p className="font-serif text-lg text-ivory">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {site.nav.map((n) => <li key={n.href}><Link className="hover:text-gold-light" href={n.href}>{n.label}</Link></li>)}
            <li><Link className="hover:text-gold-light" href="/privacy">Privacy policy</Link></li>
          </ul>
        </nav>
        <div>
          <p className="font-serif text-lg text-ivory">Visit</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden />{site.address}</li>
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden />{site.phone}</li>
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden /><a href={`mailto:${site.email}`} className="hover:text-gold-light">{site.email}</a></li>
          </ul>
          <ul className="mt-5 flex gap-4 text-sm">
            {site.social.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">{s.label}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-5 text-center text-xs text-ivory/60">
        <p>© {new Date().getFullYear()} {site.name} (fictional). Concept Website by <a href={`mailto:${site.email}`} className="text-gold-light hover:underline">DevNest Solutions</a>.</p>
      </div>
    </footer>
  );
}
