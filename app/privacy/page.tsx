import type { Metadata } from "next";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Privacy policy" };
export default function Privacy() {
  return (
    <section className="container-x max-w-3xl py-20">
      <h1 className="text-4xl">Privacy policy</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-ink/75">
        <p>This is a fictional concept website. It has no database, analytics or tracking.</p>
        <p>The booking form validates your details in your browser, then opens a prefilled email in your own email app. Nothing is stored or transmitted by this site.</p>
        <p>WhatsApp and email links open third-party services under their own privacy terms. Questions: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        <p>Replace this text with a policy reviewed for your jurisdiction before using this template for a real business.</p>
      </div>
    </section>
  );
}
