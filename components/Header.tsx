"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Leaf } from "lucide-react";
import { site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-beige/70 bg-ivory/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="flex items-center gap-2 font-serif text-xl text-olive-dark" aria-label={`${site.name} home`}>
          <Leaf className="h-5 w-5 text-gold" aria-hidden /> {site.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}
              className={`text-sm transition-colors hover:text-olive ${path === n.href ? "text-olive underline decoration-gold decoration-2 underline-offset-8" : "text-ink/70"}`}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact#booking" className="btn-primary !py-2.5">Book an appointment</Link>
        </nav>
        <button className="rounded-full p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-ivory px-5 py-8 lg:hidden">
          <ul className="space-y-1">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="block border-b border-beige py-4 font-serif text-2xl text-olive-dark">{n.label}</Link>
              </li>
            ))}
          </ul>
          <Link href="/contact#booking" className="btn-primary mt-8 w-full">Book an appointment</Link>
        </nav>
      )}
    </header>
  );
}
