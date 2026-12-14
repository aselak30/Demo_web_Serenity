# Serenity Wellness Studio — concept website by DevNest Solutions
Fictional demo. Next.js 14 (App Router), TypeScript, Tailwind CSS, lucide-react.

    npm install && npm run dev

Re-skin for another business: edit `lib/site.ts` (brand, contact, images), `lib/data.ts` (treatments, team, reviews) and colours in `tailwind.config.ts`.
Images are Unsplash placeholders loaded through `next/image`; swap for client photos before launch.
The booking form has no backend: it validates, then opens a prefilled `mailto:` link. Connect an API route or form service for real bookings.
