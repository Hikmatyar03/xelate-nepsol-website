// Product FAQs: single source for the product pages and the /faq page,
// so the two can't drift apart again.

export interface FaqItem {
  q: string;
  a: string;
  isPlaceholder?: boolean;
}

export const xelateFaq: FaqItem[] = [
  {
    q: "What is Xelate?",
    a: "Xelate is an advanced kidney health support supplement, enriched with essential nutrients to support kidney health and to break kidney stone and prevent the recurrence of kidney stone.",
  },
  {
    q: "How many capsules are in a bottle?",
    a: "Each bottle contains 30 or 75 capsules, a full month's supply.",
  },
  {
    q: "Who should take Xelate?",
    a: `1. People with kidney stones
        2. People suffering from recurrence of kidney stones
        3. People who want to avoid surgery
        4. People with high creatinine
        5. Patients with low EGFR
        6. For wellbeing and stronger kidneys`,
  },
  {
    q: "Are there any side effects?",
    a: "It may increase the patient's thirst, causing them want to drink more water.",
  },
];

export const nepsolFaq: FaqItem[] = [
  {
    q: "What is Nepsol used for?",
    a: "Nepsol is a sachet-based formula effective in relief from kidney stones, including renal tubular acidosis (RTA) with calcium stones, hypocitraturic calcium oxalate nephrolithiasis, and uric acid lithiasis with or without calcium stones.",
  },
  {
    q: "How do I take Nepsol?",
    a: "Mix the contents of one sachet in a glass of water and use immediately. Use one to two sachets daily, or as directed by your physician.",
  },
  {
    q: "Can I store a mixed sachet for later?",
    a: "No — once mixed, use immediately. Do not store an open sachet.",
  },
  {
    q: "Does Nepsol help with UTIs?",
    a: "Nepsol is formulated to provide relief from UTI symptoms, reduce the risk of recurrent UTIs, and ease the burning sensation during urination.",
  },
  {
    q: "Is Nepsol registered/approved?",
    a: "Yes — Drap En. No: 00636, manufactured by Silvia Laboratories.",
  },
  {
    q: "Where do I store Nepsol sachets?",
    a: "In a cool, dry place below 30°C, out of reach of children.",
  },
];
