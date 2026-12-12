# Health claims review

For the client's regulatory team. This file lists every health or medical claim
currently on the site, with its location and exact wording. **Nothing has been
changed in the code.** Line numbers refer to the `seo-trust-fixes` branch.

Legend: **⚑ disease-specific** means the claim names a disease or condition, or
promises to treat, cure, dissolve, prevent or relieve it. These carry the most
regulatory risk for a supplement or herbal product and need sign-off (or a
DRAP registration that covers the indication) before they stay on the site.

---

## Xelate (capsules)

Note: no DRAP registration number for Xelate appears anywhere on the site.

| ⚑ | Location | Exact text |
|---|---|---|
| ⚑ | app/xelate/page.tsx:79 | "The Kidney Stone Breaker" (page headline) |
| ⚑ | app/xelate/page.tsx:82 | "30/75 capsules formulated to support kidney health, prevents recurrence of kidney stones and everyday well-being." |
|   | app/xelate/page.tsx:19 | "Supports Kidney Health" |
| ⚑ | app/xelate/page.tsx:20 | "Xelate cap helps the filtration process of kidneys by clearing Stones , Gravels And other waiste products" |
| ⚑ | app/xelate/page.tsx:23 | "Painless Elimination:" |
| ⚑ | app/xelate/page.tsx:24 | "In most cases, patients do not experience pain or discomfort during stone expulsion, as the stones are dissolved before they are passed." |
| ⚑ | app/xelate/page.tsx:27 | "Restores Healthy Filtration" |
|   | app/xelate/page.tsx:28 | "Xelate helps support and clear the renal filtration process, promoting smooth urinary flow, maintaining clean and healthy kidneys, and supporting the overall health of the urinary tract." |
| ⚑ | app/xelate/page.tsx:31 | "Dissolves Stone Forming Compounds" |
| ⚑ | app/xelate/page.tsx:32 | "Xelate helps break down the molecular structure of kidney stones, gradually dissolving them into smaller particles that are then naturally eliminated from the body through urination." |
| ⚑ | lib/faqs.ts:13 (also app/page.tsx:46) | "Xelate is an advanced kidney health support supplement, enriched with essential nutrients to support kidney health and to break kidney stone and prevent the recurrence of kidney stone." |
| ⚑ | lib/faqs.ts:21-26 | "Who should take Xelate?": "1. People with kidney stones / 2. People suffering from recurrence of kidney stones / 3. People who want to avoid surgery / 4. People with high creatinine / 5. Patients with low EGFR / 6. For wellbeing and stronger kidneys" |
|   | lib/faqs.ts:30 | "It may increase the patient's thirst, causing them want to drink more water." (side-effect statement) |
|   | app/page.tsx:64-65 | "Advanced Kidney Health Support" / "Enriched with essential nutrients to support kidney health and general well-being. A full month of consistent daily support in every bottle." |
|   | app/page.tsx:161 | "Xelate supports daily kidney function with a 30-capsule routine." |
|   | lib/products.ts:44 (meta description, structured data) | "Xelate is a 30/75 capsule kidney health supplement enriched with essential nutrients to support kidney health and general well-being." |

**Consistency issues to resolve (Xelate)**
- Dosage says "Take 1 to 2 capsules three times a day" (app/xelate/page.tsx:50), so a
  30-capsule bottle lasts 5 to 10 days. But the FAQ says 30 or 75 capsules is "a full
  month's supply" (lib/faqs.ts:17) and the home page says "A full month of consistent
  daily support in every bottle" (app/page.tsx:65).
- The Supplement Facts panel says "Serving Size: 1 Capsule · Servings per bottle: 30",
  which also doesn't match the 3-to-6-capsules-a-day dosage or the 75-capsule bottle.
- The bottle label reads "Enriched with Essential Nutrients for Kidney Health & General
  Well-being", while the site also claims it dissolves stones and prevents recurrence.

## Nepsol (sachets)

| ⚑ | Location | Exact text |
|---|---|---|
| ⚑ | app/nepsol/page.tsx:101-103 (and app/nepsol/layout.tsx:5, page title) | "Nepsol Complete Support for Kidney & Urinary Tract Health" |
|   | app/nepsol/page.tsx:106 (and lib/products.ts:46, meta description) | "Nepsol is a DRAP-registered sachet formula (10 sachets per carton) with 8 active ingredients. A powerful formula for overall renal wellness. Drap En. No: 00636." |
| ⚑ | app/page.tsx:79 | "Effective in Relief from Kidney Stone" |
| ⚑ | app/page.tsx:80 | "A DRAP-registered herbal sachet formula with 8 active ingredients clinically indicated for kidney stone conditions, UTI relief, and urinary tract health." |
| ⚑ | app/page.tsx:162 | "Nepsol targets kidney stone relief with an 8-ingredient herbal sachet formula." |
| ⚑ | app/nepsol/page.tsx:19-23 | "UTI Relief": "Provides relief from UTI symptoms" / "Helps reduce the risk of recurrent UTIs" / "Reduces the burning sensation during urination" |
|   | app/nepsol/page.tsx:29-32 | "Supports kidney and urinary tract health" / "Helps maintain normal urinary flow" / "Supports healthy kidney function" / "Helps maintain a healthy urinary environment" |
| ⚑ | app/nepsol/page.tsx:36-41 | "Stone Management": "Helps support the passage of concretions, gravel, and stones" / "May help prevent new kidney stones from forming" / "May inhibit the recurrence of stones" / "Helps in the expulsion of kidney and bladder stones" |
|   | app/nepsol/page.tsx:47-48 | "Helps reduce mild fluid retention" / "An all-round solution for urinary complaints" |
| ⚑ | app/nepsol/page.tsx:224 | "Clinically Indicated For" |
| ⚑ | app/nepsol/page.tsx:65-67 | "Renal tubular acidosis (RTA) with calcium stones" / "Hypocitraturic calcium oxalate nephrolithiasis" / "Uric acid lithiasis with or without calcium stones" |
|   | app/nepsol/page.tsx:226 | "As stated on regulatory-approved packaging" (confirm this is accurate) |
| ⚑ | lib/faqs.ts:37 (shorter version at app/page.tsx:50) | "Nepsol is a sachet-based formula effective in relief from kidney stones, including renal tubular acidosis (RTA) with calcium stones, hypocitraturic calcium oxalate nephrolithiasis, and uric acid lithiasis with or without calcium stones." |
| ⚑ | lib/faqs.ts:49 | "Nepsol is formulated to provide relief from UTI symptoms, reduce the risk of recurrent UTIs, and ease the burning sensation during urination." |
| ⚑ | Product image (public/images/nepsol-shot.webp, nepsol-pack.webp) | The carton printed in the photo reads "Kidney Detox" and "Provides Health To Kidney". The hero film shows the same carton. |

**Consistency issues to resolve (Nepsol)**
- Manufacturer: "Silvia Laboratories" (app/nepsol/page.tsx:210, :286; lib/faqs.ts:53;
  app/page.tsx:54) vs "Fidelity Pharma" (components/Footer.tsx:94).
- The ingredients heading says "Each Sachet Contains" but the subheading says
  "Precise herbal extract potencies per 10-sachet carton" (app/nepsol/page.tsx:186, :189).
- The new carton photo says "Kidney Detox"; the old carton and the site say "Effective in
  Relief from Kidney Stone". Confirm which packaging is current.

## Company-wide and general claims

| ⚑ | Location | Exact text |
|---|---|---|
|   | app/page.tsx:155 | "Two Ways to Protect Your Kidneys" (home headline) |
|   | app/page.tsx:148 | "Kidney & Urinary Health, Backed by Two Formulas" |
|   | app/page.tsx:18 | "DRAP-Registered" / "Drap En. No: 00636" (shown in the credentials strip next to both products; the number is Nepsol's only) |
|   | app/page.tsx:20 | "Physician-Guided Use" / "Evidence-based health" (no evidence or physician involvement is cited) |
|   | app/page.tsx:28 | "Your kidneys filter your blood up to 25 times a day..." (needs a source) |
|   | app/page.tsx:33 | "Your kidneys filter approximately 180 litres of fluid from your blood daily..." (needs a source) |
|   | app/page.tsx:38 | "Approximately 1 in 10 adults may develop kidney stones during their lifetime..." (needs a source) |
|   | app/page.tsx:278 | "Your kidneys work around the clock. Supporting them proactively is one of the most impactful things you can do for long-term health." |
|   | app/layout.tsx:31 (site meta description) | "Two precision-formulated kidney health products: Xelate for advanced daily kidney support, and Nepsol for effective relief from kidney stones. DRAP-registered." (implies both are DRAP-registered) |
|   | app/layout.tsx:40 (meta keywords) | "DRAP registered" |
|   | components/Footer.tsx:28 | "Two precision-formulated kidney health products, made to support your urinary system from daily wellness to targeted stone relief." |

Disclaimers already present: "Consult your physician before starting any new supplement
or treatment." (components/Footer.tsx:102, components/FaqTabs.tsx:68) and "Consult your
physician for personalized medical advice." (app/nepsol/page.tsx:245).

---

## Typos and grammar (not fixed, copy is locked)

| Location | Text | Note |
|---|---|---|
| app/xelate/page.tsx:20 | "...by clearing Stones , Gravels And other waiste products" | "waiste" → "waste"; stray space before the comma; "Stones", "Gravels", "And" capitalised mid-sentence; no full stop; "Xelate cap" reads informally |
| app/xelate/page.tsx:23 | "Painless Elimination:" | trailing colon in a heading |
| app/xelate/page.tsx:82 | "...formulated to support kidney health, prevents recurrence of kidney stones and everyday well-being." | verb tense doesn't match ("support ... prevent"); "everyday well-being" doesn't attach to "prevents" |
| app/xelate/page.tsx:50 | "...three times a day after meal or as advised by Physician." | "after meals"; "physician" lowercase |
| lib/faqs.ts:13, app/page.tsx:46 | "...to break kidney stone and prevent the recurrence of kidney stone." | "kidney stones" (plural) |
| lib/faqs.ts:30 | "...causing them want to drink more water." | missing "to": "causing them to want" |
| lib/faqs.ts:26 | "For wellbeing and stronger kidneys" | "well-being" is spelled with a hyphen elsewhere on the site |
| app/page.tsx:79 | "Effective in Relief from Kidney Stone" | "Kidney Stones" |
| lib/products.ts:46, app/nepsol/layout.tsx | "...8 active ingredients, A powerful formula..." | capital "A" after a comma (the on-page version uses a full stop) |
| Various | "Drap En. No" vs "DRAP" | inconsistent capitalisation of DRAP |
| app/page.tsx:50 vs lib/faqs.ts:37 | Nepsol "What is ... used for?" answer | the home page version stops at "uric acid lithiasis." and drops "with or without calcium stones" |
| app/faq/page.tsx | "No return policy" | no full stop; reads as a fragment |
