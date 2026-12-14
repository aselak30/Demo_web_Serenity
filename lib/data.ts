import { img } from "./site";

export type Treatment = { slug: string; name: string; duration: string; price: number; image: string; blurb: string; detail: string };
export const treatments: Treatment[] = [
  { slug: "full-body", name: "Full Body Massage", duration: "60 min", price: 85, image: img.massage, blurb: "Long, flowing strokes that release tension from head to toe.", detail: "A warm-oil massage using gentle to medium pressure. Ideal if you are new to massage or simply need to slow down." },
  { slug: "aromatherapy", name: "Aromatherapy", duration: "75 min", price: 105, image: img.spa, blurb: "Pure botanical oils blended for your mood and skin.", detail: "You choose a calming, uplifting or grounding blend. Slow, rhythmic movements pair with deep breathing." },
  { slug: "deep-tissue", name: "Deep Tissue Massage", duration: "60 min", price: 95, image: img.room, blurb: "Firm, focused work on knots, shoulders and lower back.", detail: "Targets stubborn muscle tension from desk work, training or travel. Pressure is always adjusted to you." },
  { slug: "hot-stone", name: "Hot Stone Therapy", duration: "90 min", price: 125, image: img.calm, blurb: "Smooth heated basalt stones melt away deep tension.", detail: "Warm stones are placed and glided along the body, softening muscles so the massage can go further, more gently." },
  { slug: "ayurvedic", name: "Ayurvedic Treatments", duration: "90 min", price: 135, image: img.hero, blurb: "Traditional herbal-oil therapies suited to your dosha.", detail: "Includes a short consultation, then warm medicated oils and rhythmic strokes inspired by Ayurvedic tradition." },
  { slug: "facial", name: "Facial Treatments", duration: "50 min", price: 78, image: img.spa, blurb: "Cleansing, massage and a mask matched to your skin.", detail: "A skin analysis guides the products. Finished with a facial massage that relaxes the jaw, brow and neck." },
];

export const packages = [
  { name: "Restore", price: 160, duration: "2 hr 30 min", items: ["Full Body Massage", "Express Facial", "Herbal tea ritual"], featured: false },
  { name: "Renew", price: 245, duration: "3 hr 30 min", items: ["Aromatherapy", "Hot Stone Therapy", "Facial Treatment", "Herbal tea ritual"], featured: true },
  { name: "Ayurveda Day", price: 320, duration: "5 hr", items: ["Dosha consultation", "Ayurvedic Treatment", "Deep Tissue Massage", "Light vegetarian lunch"], featured: false },
];

export const testimonials = [
  { quote: "I walked in rushed and walked out unhurried. The room, the oils, the quiet: everything was considered.", name: "Amara D.", role: "Demo guest" },
  { quote: "The deep tissue session fixed a shoulder I had ignored for a year. My therapist listened before she started.", name: "Daniel R.", role: "Demo guest" },
  { quote: "The Renew package is my monthly reset. It feels like a retreat, ten minutes from home.", name: "Priya S.", role: "Demo guest" },
];

export const team = [
  { name: "Nadia Perera", role: "Founder & Senior Therapist", bio: "15 years in massage and Ayurvedic therapy." },
  { name: "Kavin Silva", role: "Deep Tissue Specialist", bio: "Trained in sports recovery and rehabilitation." },
  { name: "Maya Fernando", role: "Facial & Skin Therapist", bio: "Focuses on gentle, plant-based skincare." },
];

export const values = [
  { title: "Unhurried", text: "Every session starts with time to arrive, not a clock to beat." },
  { title: "Personal", text: "We adjust pressure, oils and pace to your body on the day." },
  { title: "Natural", text: "Cold-pressed oils and botanical blends, chosen with care." },
  { title: "Quiet", text: "Small treatment rooms, soft light and low sound." },
];

export const reasons = [
  { title: "Certified therapists", text: "Every therapist is trained, insured and continually mentored." },
  { title: "Natural products", text: "Plant-based oils and skincare, free from harsh fragrance." },
  { title: "Private rooms", text: "Calm, single-guest treatment rooms with adjustable lighting." },
  { title: "Flexible booking", text: "Daily appointments, including evenings." },
];
