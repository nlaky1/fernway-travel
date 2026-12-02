# Fernway proposal audit (30 Nov 2026)

Project audited: `/Users/nikhil/Documents/fern project/fernway-site` (only candidate; Next.js 14.2.35, git repo `nlaky1/fernway-travel`, clean tree, 14 commits, last 29 Nov 2026, `.vercel/project.json` present, README lists live URL fernway-site-red.vercel.app). Whether fernway.in actually points at Vercel: not verified (no DNS check done).
Legal points below are flags only: check with a CA or lawyer.

## 1. Findings

| Sev | Finding | Fix |
|---|---|---|
| HIGH | Lead capture does not reach Pallavi. `LeadCaptureModal.tsx` L50-61 only writes to the visitor's own `localStorage` ("fernway_leads"); no fetch, no API route (no `src/app/api`). The only route to her is a manual "Send Voucher on WhatsApp" button. Quiz has no submit/storage. Message says "connecting to Google Sheet with instant phone alerts" as if it exists. | Say it is to be built. Offer "enquiries to Google Sheet + WhatsApp/email alert" as a setup item with a date. |
| HIGH | No payments, email, PDF, Pixel, GA4 code at all (grep for razorpay/cashfree/gtag/fbq/resend/mailto-send: nothing; package.json has no such dep). Message says "we'll kick off" so partly honest, but "instant" and "Automated PDF itinerary packet" imply more than exists. PDF generation is a separate build. | Drop "instant". List PDF as optional/phase 2 or price it. |
| HIGH | "Spots Left" counters are hardcoded (`TripShowcase.tsx` seatsLeft 4/5/6/3; shown as "Only N seats left", `HeroBlowingPetalsSlider.tsx` L374). Monthly support "updating Spots Left" means manual edits. If numbers are not true, this is false urgency under India's Guidelines for Prevention and Regulation of Dark Patterns, 2023 (CCPA, 30 Nov 2023; confirmed via secondary sources only, primary Gazette not checked). | Pallavi must confirm real seats before launch; state that counters are manually updated from her real booking count. |
| HIGH | Site dates are stale today (30 Nov 2026): Meghalaya 18-23 Apr 2026, Kashmir 10-15 May, Bali 20-26 Jun, Spiti 14-21 Jul 2026, Rajasthan 12-18 Nov 2026 (`TripShowcase.tsx` L46, 120, 201, 270, 346). Modal list also has Sept/Oct 2026 trips. Message says "updating 2026 departure dates" but it is already late 2026. Launching with past dates and "seats left" looks broken and is misleading. | Get 2027 departures from Pallavi before launch; make this a launch blocker. |
| HIGH | No privacy policy, terms, refund/cancellation page, or consent banner (grep: no privacy page; only a photo-privacy line in SafetyCharter). Meta Pixel/GA4 need consent under DPDP Act 2023 (check with a lawyer on timing of rules), and Razorpay/Cashfree onboarding normally requires published privacy, terms and refund pages. | Add these pages + cookie consent to scope; get Pallavi's cancellation policy. |
| HIGH | Payment gateway realities missing: merchant account must be in Pallavi's business name with her KYC (PAN, bank, business proof, GST if registered); fees (~2%+GST typical, not verified) are paid by her; settlement is T+1 to T+3 or more, not instant; approval can be rejected or take days; refunds and chargebacks are hers, agency is not liable. Travel is a category some gateways review more closely (not verified). | Add one line: merchant account in her name, approval is the gateway's decision, fees and refunds are hers. |
| MED | Deposit numbers inconsistent: "₹8k-₹15k" deposits vs "₹10k advance deposits" in WhatsApp scripts; trip prices are ₹38.5k-68k. | Use one rule, e.g. "[advance %/amount] per trip", confirmed by Pallavi. |
| MED | "3 proven closing templates": no scripts exist in the repo (not verified elsewhere); "proven" has no evidence. | Say "3 WhatsApp reply templates" (and only if written). |
| MED | "24-hr priority support" undefined: 24-hour response, 24x7, India time, which days? | "Reply within [1 working day]". |
| MED | "easily tracked via payment gateway / voucher leads" (Option B): the voucher is not tracked anywhere; bookings via WhatsApp/bank transfer won't appear in the gateway. Definition, count, payment timing and what happens when retainer stops are all missing. Dispute risk. | Define: counts only if paid through the site gateway, deposit received, not refunded; paid monthly by [date] from a gateway report she shares; reconcile on request. State survival of share after retainer ends (e.g. none, or [x] months). |
| MED | GST: 18% on services not mentioned; whether the agency is registered is unknown (founder question). Amounts may be incl./excl. GST. Option B per-booking share may also need invoicing. | State "plus GST if applicable" only after founder confirms registration. |
| MED | Unstated third-party costs: domain renewal, Vercel (free hobby tier is for non-commercial use per Vercel terms; check, Pro is paid per seat, not verified in this audit), Google Workspace (site lists hello@/trips@/pallavi@fernway.in; mail host unknown), gateway fees, Meta ad spend. | One line: "third-party costs (domain, ads, gateway fees, email) are billed to you directly". |
| MED | Ownership: README says domain via GoDaddy; domain/GoDaddy/Vercel/GitHub (repo is under nlaky1, Vercel team is agency's) are all in the agency's name. Message says agency manages domain. Code/design ownership under B undefined. | Domain, gateway, GA4, Meta, Search Console in Pallavi's name; code license: [owned by her on full payment / licensed while retainer active]. Founder decides. |
| MED | Missing terms: launch date, advance %, revision rounds, support exclusions (new pages, redesigns, ad management, photo shoots), cancellation notice. | Added as placeholders below. |
| MED | "Custom luxury Next.js" and "Master Brand Asset Pack: vector logos": no SVG/vector files exist (`find *.svg` empty); only PNG/WebP/JPG in `public/brand/`. Pallavi's photo, trip photos used: confirm rights. | Say "logo pack (PNG/WebP)" or obtain vectors. Confirm photo permissions with Pallavi. |
| LOW | "Instagram retargeting" needs Meta Business account, Pixel, and ad spend; does not work without ads and consent. | Say "Pixel installed; ads are a separate service". |
| LOW | Search Console submission: no `robots.txt`/`sitemap.xml` in `public/` or `src/app` (not verified for generated routes; none found). GSC "organic discovery" is not guaranteed ranking. Domain verification needs her DNS/account. | Add sitemap/robots to scope; avoid ranking claims. |
| LOW | WhatsApp format: `**double**` shows literal asterisks; emojis heavy; message is ~300 words. | Use `*single*`, fewer emojis, shorter. |

## 2. Deliverables checklist

| Item | Status | Evidence |
|---|---|---|
| Next.js site live | Built, deployed (partly verified) | `package.json` next 14.2.35; `.vercel/project.json` projectId prj_trx...; README live URL. fernway.in DNS not verified. |
| Petal physics | Built | `src/components/PetalCanvas.tsx`, `BlowingPetalCanvas.tsx` (canvas, wind modes per README) |
| Soundscapes | Built | `SoundscapePlayer.tsx` (Web Audio oscillators; synthesized ambience, no audio files) |
| Destination slider | Built | `HeroBlowingPetalsSlider.tsx`; `TripShowcase.tsx` itinerary modals. Dates stale. |
| Meet Pallavi story | Built | `FoundersStory.tsx`, `public/brand/pallavi_vyas*.webp` |
| Razorpay/Cashfree payments | Not built | no dependency or code; guide doc line 9 only plans "payment link or gateway" |
| Email receipt + PDF itinerary + owner alerts | Not built | no email lib, no API route, only `mailto:` link in `Footer.tsx` L190 |
| Google Sheet lead capture + phone alerts | Not built (fake-looking) | `LeadCaptureModal.tsx` L50-61 localStorage only |
| ₹3k voucher | Partly built | UI/badge and WhatsApp send button (`LeadCaptureModal.tsx` L82, L245-270); no code generation, no redemption/validation, no stated terms |
| Quiz | Partly built | `TripMatchmakerQuiz.tsx` UI; no data capture |
| Meta Pixel | Not built | no `fbq`/pixel code |
| GA4 | Not built | no gtag/GA code |
| Consent banner / privacy / terms / refund pages | Not built | no such files in `src/app` (only page, layout) |
| Search Console | Not built | no verification tag in `layout.tsx` metadata; no sitemap/robots. Metadata/canonical exist. |
| WhatsApp sales scripts | Not built (not verified outside repo) | no templates in repo; the only script is the visitor-facing prefilled message in `site.ts` |
| Brand asset pack | Partly built | `public/brand/` has logo, emblem circle, badges in PNG/WebP/JPG; no SVG/vector; Drive folder not verified |
| WhatsApp float button | Built (not promised) | `WhatsAppFloatingButton.tsx` |

## 3. Pricing math (12 months, excl. GST, excl. gateway fees)

Option A = 50,000 + 12 x 5,000 = **₹1,10,000** flat.
Option B = 25,000 + 12 x 2,500 = 55,000 + ₹2,000 x bookings.

| Website bookings / year | A | B | Cheaper |
|---|---|---|---|
| 5 | 1,10,000 | 65,000 | B by 45,000 |
| 15 | 1,10,000 | 85,000 | B by 25,000 |
| 30 | 1,10,000 | 1,15,000 | A by 5,000 |

Break-even: 55,000 + 2,000n = 1,10,000 gives n = 27.5, so B costs more from 28 bookings. Also, the "50% lower upfront" is correct on setup. B's share is ~4% of an average ₹48k trip. Note B's retainer is 50% of A's but the same duties.

Coherence with new public "websites from ₹10,000": the numbers are not contradictory only if the Fernway scope (payments, CRM, tracking, email/PDF, monthly management) is clearly a custom-scope build, not the "from" price. A ₹5,000/month retainer is 6x the ₹10k entry price per year and may confuse. Opinion (founder's call): A and B are defensible given payments + CRM + ongoing updates, but B's per-guest fee needs a hard definition and ideally a cap, as it is the riskiest for disputes. Consider reconciling with public pricing by showing "from ₹10,000" as basic brochure sites and Fernway as custom.

## 4. Corrected WhatsApp message

```
Hi Pallavi,

Here is the Fernway plan and two pricing options.

*Already built*
- Website: petal animation, soundscape, destination slider, trip pages, Meet Pallavi story
- Brand logo pack (PNG/WebP)

*We will set up before launch (by [launch date])*
- Payment link/gateway (Razorpay or Cashfree): account opens in *your* name with your KYC; the gateway approves it. Fees and refunds are yours; money settles in a few working days.
- Enquiry form + voucher/quiz leads saved to your Google Sheet, with an alert to you on WhatsApp or email
- Privacy policy, terms and cookie consent (needed for ads tracking and the gateway)
- GA4 and Meta Pixel installed; Google Search Console submitted
- 3 WhatsApp reply templates for enquiries
- Email confirmation to the traveller after payment [PDF itinerary: optional extra]

*Before we go live I need from you:* 2027 departure dates, real seats left, your cancellation/refund policy, advance amount [advance %].

*Monthly support:* updating dates, itineraries, seat counts and photos; hosting and gateway/domain upkeep; replies within [1 working day]. Not included: new pages, redesign, ad management, photo shoots.

*Option A*
Setup ₹50,000 + ₹5,000/month. No commission.

*Option B*
Setup ₹25,000 + ₹2,500/month + ₹2,000 per paid booking made through the website payment gateway (deposit received, not refunded). Paid monthly from the gateway report. [Share continues/stops if retainer stops: ___]

Prices [include / exclude] GST. Domain, email, gateway fees and ad spend are paid by you directly, and the domain and accounts stay in your name. Setup advance [advance %]; revisions: [2] rounds; cancel with [30 days] notice. Code/design ownership: [___].

Which option suits you? Once you pick, we start the payment and lead setup.
```
