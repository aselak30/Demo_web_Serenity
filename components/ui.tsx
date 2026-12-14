import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import type { Treatment } from "@/lib/data";

export function PageHero({ title, intro, image }: { title: string; intro: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-olive-dark">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
      <div className="container-x py-20 md:py-28">
        <h1 className="max-w-2xl text-4xl text-ivory sm:text-5xl md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ivory/80">{intro}</p>
      </div>
    </section>
  );
}

export function SectionTitle({ title, text, center = false }: { title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 leading-relaxed text-ink/70">{text}</p>}
    </div>
  );
}

export function DemoNote({ children = "Fictional demo content. Treatments, prices and business details are examples only." }: { children?: string }) {
  return <p className="mt-8 rounded-xl border border-gold/40 bg-linen px-4 py-3 text-sm text-ink/70">{children}</p>;
}

export function TreatmentCard({ t, detailed = false }: { t: Treatment; detailed?: boolean }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_1px_0_#E4D8C0]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={t.image} alt={`${t.name} at Serenity (demo image)`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl">{t.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/70">{detailed ? t.detail : t.blurb}</p>
        <div className="mt-auto flex items-center justify-between pt-5 text-sm">
          <span className="flex items-center gap-1.5 text-sage-700"><Clock className="h-4 w-4" aria-hidden />{t.duration}</span>
          <span className="font-serif text-xl text-olive">from ${t.price}</span>
        </div>
        {detailed && <Link href={`/contact?service=${t.slug}#booking`} className="btn-ghost mt-5">Request this treatment</Link>}
      </div>
    </article>
  );
}
