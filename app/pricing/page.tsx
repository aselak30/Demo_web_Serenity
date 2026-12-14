import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHero, SectionTitle, DemoNote } from "@/components/ui";
import { treatments, packages } from "@/lib/data";
import { img } from "@/lib/site";

export const metadata: Metadata = { title: "Pricing & Packages", description: "Sample treatment prices and wellness packages (fictional demo)." };

export default function Pricing() {
  return (
    <>
      <PageHero title="Pricing & packages" intro="Clear prices, no hidden extras. Packages combine treatments for a longer, deeper visit." image={img.room} />
      <section className="container-x py-20">
        <SectionTitle title="Individual treatments" />
        <ul className="mt-8 divide-y divide-beige rounded-2xl bg-white px-6 shadow-[0_1px_0_#E4D8C0]">
          {treatments.map((t) => (
            <li key={t.slug} className="flex items-center justify-between gap-4 py-5">
              <div><h3 className="text-xl">{t.name}</h3><p className="text-sm text-ink/60">{t.duration}</p></div>
              <p className="font-serif text-2xl text-olive">${t.price}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-sage-100 py-20">
        <div className="container-x">
          <SectionTitle title="Wellness packages" text="Longer visits at a better value than booking separately." />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {packages.map((p) => (
              <article key={p.name} className={`flex flex-col rounded-2xl p-8 ${p.featured ? "bg-olive text-ivory" : "bg-ivory"}`}>
                <h3 className={`text-3xl ${p.featured ? "text-ivory" : ""}`}>{p.name}</h3>
                <p className={`text-sm ${p.featured ? "text-ivory/70" : "text-ink/60"}`}>{p.duration}</p>
                <p className="mt-5 font-serif text-5xl">${p.price}</p>
                <ul className="mt-6 space-y-3 text-sm">
                  {p.items.map((i) => <li key={i} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-gold" aria-hidden />{i}</li>)}
                </ul>
                <Link href="/contact#booking" className={`mt-8 ${p.featured ? "btn bg-gold text-olive-dark hover:bg-gold-light" : "btn-primary"}`}>Enquire about {p.name}</Link>
              </article>
            ))}
          </div>
          <DemoNote>Sample pricing in USD. Fictional demo content, not a real offer.</DemoNote>
        </div>
      </section>
    </>
  );
}
