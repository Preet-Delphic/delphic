/** Local assets from /public/assets (all_assets folder) */
const base = '/assets';

export const assets = {
  logo: `${base}/delphic-logo.png`,
  logoWordmark: `${base}/Rectangle 23830.png`,
  heroBuilding: `${base}/hero-building.png`,
  missionImage: `${base}/mission/mission-globe.jpg`,
  team: [
    `${base}/people/photo-0.jpg`,
    `${base}/people/photo-1.jpg`,
    `${base}/people/photo-2.jpg`,
    `${base}/people/photo-3.jpg`,
    `${base}/people/photo-4.jpg`,
    `${base}/people/photo-5.jpg`,
  ],
  experts: {
    strategic: `${base}/STRATEGIC THINKERS.png`,
    technology: `${base}/TECHNOLOGY EXPERTS.png`,
    collaborative: `${base}/COLLABORATIVE PARTNERS.png`,
  },
  industries: {
    healthcare: `${base}/HEALTHCARE.png`,
    fintech: `${base}/FINTECH.png`,
    retail: `${base}/RETAIL.png`,
    education: `${base}/EDUCATION.png`,
    logistics: `${base}/LOGISTICS.png`,
    realEstate: `${base}/REAL ESTATE.png`,
    manufacturing: `${base}/MANUFACTURING.png`,
    travel: `${base}/TRAVEL & HOSPITALITY.png`,
  },
  projects: [`${base}/Project image 1.png`, `${base}/Project image 2.png`],
  groupWhatsapp1: `${base}/WhatsApp Image 2026-05-22 at 15.14.10 3.png`,
  groupWhatsapp2: `${base}/WhatsApp Image 2026-05-22 at 15.14.10 (1) 2.png`,
  groupDelphic: `${base}/Frame 1618873053.png`,
  groupAcconcy: `${base}/Acconcy 4.png`,
  testimonials: Array.from({ length: 11 }, (_, i) => `${base}/testimonial ${i + 1}.png`),
  culture: Array.from({ length: 6 }, (_, i) => `${base}/Delphic Culture ${i + 1}.png`),
} as const;
