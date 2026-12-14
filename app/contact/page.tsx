import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import { PageHero } from "@/components/ui";
import { img, site, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Book & Contact", description: "Request an appointment or contact Serenity Wellness Studio (fictional demo)." };

export default function Contact({ searchParams }: { searchParams: { service?: string } }) {
  return (
    <>
      <PageHero title="Book an appointment" intro="Tell us what you would like and when. We will reply to confirm availability." image={img.spa} />
      <section id="booking" className="container-x grid scroll-mt-24 gap-10 py-20 lg:grid-cols-5">
        <div className="lg:col-span-3"><BookingForm defaultService={searchParams.service ?? ""} /></div>
        <aside className="space-y-8 lg:col-span-2">
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-gold" aria-hidden />{site.address}</li>
            <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-gold" aria-hidden />{site.hours}</li>
            <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-gold" aria-hidden /><a href={`tel:+${site.whatsapp}`}>{site.phone}</a></li>
            <li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-gold" aria-hidden /><a href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary w-full"><MessageCircle className="h-4 w-4" aria-hidden />Chat on WhatsApp</a>
          <div role="img" aria-label="Map placeholder" className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-dashed border-sage-500 bg-sage-100 p-6 text-center">
            <MapPin className="h-8 w-8 text-sage-700" aria-hidden />
            <p className="mt-3 font-serif text-xl text-olive-dark">Google Maps placeholder</p>
            <p className="mt-1 text-sm text-ink/60">Embed your real location here. This address is fictional.</p>
          </div>
        </aside>
      </section>
    </>
  );
}
