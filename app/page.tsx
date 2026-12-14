import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Flower2, CalendarCheck, Quote } from "lucide-react";
import { treatments, testimonials, reasons } from "@/lib/data";
import { img, site } from "@/lib/site";
import { SectionTitle, TreatmentCard, DemoNote } from "@/components/ui";

const reasonIcons = [ShieldCheck, Leaf, Flower2, CalendarCheck];

export default function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[78vh] items-end overflow-hidden bg-olive-dark">
        <Image src={img.hero} alt="Candles, stones and orchids arranged in a quiet spa room (demo image)" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-olive-dark/90 via-olive-dark/40 to-transparent" />
        <div className="container-x hero-rise pb-16 pt-32 md:pb-24">
          <h1 className="max-w-3xl text-5xl leading-[1.05] text-ivory sm:text-6xl md:text-7xl">{site.tagline}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/85">Massage, aromatherapy, Ayurvedic and facial treatments in quiet private rooms. Book an hour that is entirely yours.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/contact#booking" className="btn bg-gold text-olive-dark hover:bg-gold-light">Book an appointment</Link>
            <Link href="/services" className="btn border border-ivory/50 text-ivory hover:bg-ivory/10">View treatments</Link>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle title="Featured treatments" text="Our most requested therapies, each adapted to you on the day." />
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-olive hover:text-gold">All treatments <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.slice(0, 3).map((t) => <TreatmentCard key={t.slug} t={t} />)}
        </div>
        <DemoNote />
      </section>

      <section className="bg-sage-100 py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-tr-[8rem]">
            <Image src={img.room} alt="Treatment room with soft natural light (demo image)" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionTitle title="Why guests return" text="Good treatments are about skill. Great ones are also about how the whole visit feels." />
            <dl className="mt-10 grid gap-8 sm:grid-cols-2">
              {reasons.map((r, i) => { const Icon = reasonIcons[i]; return (
                <div key={r.title}><Icon className="h-6 w-6 text-gold" aria-hidden /><dt className="mt-3 font-serif text-xl text-olive-dark">{r.title}</dt><dd className="mt-1 text-sm leading-relaxed text-ink/70">{r.text}</dd></div>
              ); })}
            </dl>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <SectionTitle center title="Kind words" text="Sample reviews written for this concept site." />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name} className="rounded-2xl border border-beige bg-white/60 p-7">
              <Quote className="h-6 w-6 text-gold" aria-hidden />
              <blockquote className="mt-4 font-serif text-xl leading-snug text-olive-dark">{t.quote}</blockquote>
              <p className="mt-5 text-sm text-ink/60">{t.name}, {t.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle title="A look inside" />
          <Link href="/gallery" className="inline-flex items-center gap-2 text-sm text-olive hover:text-gold">Open gallery <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {[img.spa, img.massage, img.calm, img.room].map((src, i) => (
            <div key={i} className={`relative overflow-hidden rounded-xl ${i % 2 ? "aspect-[3/4]" : "aspect-square md:aspect-[3/4] md:translate-y-8"}`}>
              <Image src={src} alt="Spa interior or treatment detail (demo image)" fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className="container-x">
        <div className="rounded-[2rem] bg-olive px-6 py-14 text-center text-ivory sm:px-12 md:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl text-ivory sm:text-4xl md:text-5xl">Your hour of quiet is waiting.</h2>
          <p className="mx-auto mt-4 max-w-lg text-ivory/80">Send an enquiry and we will confirm a time with you.</p>
          <Link href="/contact#booking" className="btn mt-8 bg-gold text-olive-dark hover:bg-gold-light">Book an appointment</Link>
        </div>
      </section>
    </>
  );
}
