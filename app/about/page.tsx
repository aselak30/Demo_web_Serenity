import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SectionTitle, DemoNote } from "@/components/ui";
import { team, values } from "@/lib/data";
import { img } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "Our philosophy, values and the therapists behind Serenity Wellness Studio (fictional concept)." };

export default function About() {
  return (
    <>
      <PageHero title="A quieter way to look after yourself" intro="Serenity began as one treatment room and a belief that rest is part of health, not a reward for it." image={img.calm} />
      <section className="container-x grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <SectionTitle title="Our philosophy" />
          <div className="mt-6 space-y-4 leading-relaxed text-ink/75">
            <p>We combine hands-on therapy with the unhurried pace of traditional Ayurvedic care. Each visit begins with a short conversation, so the treatment fits your body, not a script.</p>
            <p>Our rooms are small and private, our products are plant-based, and our schedule leaves time between guests. The result is a place where you can fully switch off.</p>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] rounded-bl-[7rem]">
          <Image src={img.spa} alt="Warm spa interior (demo image)" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
        </div>
      </section>
      <section className="bg-sage-100 py-20 md:py-28">
        <div className="container-x">
          <SectionTitle title="What we value" />
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => <li key={v.title} className="border-t-2 border-gold pt-5"><h3 className="text-2xl">{v.title}</h3><p className="mt-2 text-sm leading-relaxed text-ink/70">{v.text}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="container-x py-20 md:py-28">
        <SectionTitle title="Meet the team" text="Fictional team profiles for demonstration." />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {team.map((m) => (
            <li key={m.name} className="rounded-2xl bg-white p-7 text-center shadow-[0_1px_0_#E4D8C0]">
              <div aria-hidden className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-sage-300 font-serif text-3xl text-olive-dark">{m.name.split(" ").map((n) => n[0]).join("")}</div>
              <h3 className="mt-5 text-2xl">{m.name}</h3>
              <p className="text-sm text-sage-700">{m.role}</p>
              <p className="mt-3 text-sm text-ink/70">{m.bio}</p>
            </li>
          ))}
        </ul>
        <DemoNote>All names, qualifications and experience shown are fictional placeholders.</DemoNote>
      </section>
    </>
  );
}
