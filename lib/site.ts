// Single source of truth for brand details. Swap these to re-skin the demo
// for a salon, Ayurveda centre or yoga studio.
export const site = {
  name: "Serenity Wellness Studio",
  short: "Serenity",
  tagline: "Rediscover Balance. Reconnect With Yourself.",
  description: "A calm, restorative spa experience: massage, aromatherapy, Ayurvedic and facial treatments. Fictional concept website by DevNest Solutions.",
  whatsapp: "94762948231",
  email: "devnest78@gmail.com",
  phone: "+94 76 294 8231",
  address: "12 Lotus Lane, Colombo 07, Sri Lanka (fictional)",
  hours: "Daily, 9:00 am – 8:00 pm (demo hours)",
  url: "https://serenity-demo.example.com",
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
  nav: [
    { href: "/", label: "Home" }, { href: "/about", label: "About" }, { href: "/services", label: "Treatments" },
    { href: "/pricing", label: "Pricing" }, { href: "/gallery", label: "Gallery" }, { href: "/contact", label: "Contact" },
  ],
};
export const waLink = (text = "Hello Serenity Wellness Studio (demo), I'd like to enquire about a treatment.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
const u = (id: string, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;
export const img = {
  hero: u("photo-1540555700478-4be289fbecef", 2000),
  massage: u("photo-1544161515-4ab6ce6db874"),
  spa: u("photo-1515377905703-c4788e51af15"),
  room: u("photo-1600334129128-685c5582fd35"),
  calm: u("photo-1519823551278-64ac92734fb1"),
};
