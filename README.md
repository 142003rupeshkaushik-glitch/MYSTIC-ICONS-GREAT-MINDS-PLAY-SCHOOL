# Mystic Icons Great Minds Play School & Day Care — Website

The website for **Mystic Icons Great Minds Play School & Day Care** (GMPS), Dwarka Mor, New Delhi.
It is a single page styled like an interactive storybook, with an admission enquiry flow that hands off to WhatsApp.

**Tech:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion for React · Lucide React · React Hook Form + Zod.

---

## 1. Setup

Requirements: **Node.js 20.9+** (Node 22 recommended) and npm.

```bash
npm install
cp .env.example .env.local   # optional, see "Environment variables"
npm run dev                  # http://localhost:3000
```

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Development server with hot reload   |
| `npm run build` | Production build (must pass)         |
| `npm start`     | Serve the production build           |
| `npm run lint`  | ESLint (Next.js + React Compiler rules) |

## 2. Dependencies

| Package | Why |
| --- | --- |
| `next`, `react`, `react-dom` | Framework |
| `tailwindcss` (+ `@tailwindcss/turbopack`) | Styling and design tokens (`app/globals.css`) |
| `motion` | Scroll reveals, carousel, menu, parallax and the scroll-linked slide |
| `lucide-react` | Icons |
| `react-hook-form`, `zod`, `@hookform/resolvers` | Admission form and validation (the same schema runs in the browser and on the server) |

Fonts are **Fredoka** for headings and **Nunito** for body text. `next/font` self-hosts them at build time.

## 3. Project structure

```
app/
  layout.tsx            fonts, SEO metadata, Open Graph
  page.tsx              section order + LocalBusiness (Preschool/ChildCare) JSON-LD
  globals.css           colour palette, buttons, keyframes, reduced-motion rules
  api/enquiry/route.ts  optional webhook delivery for enquiries
  privacy/page.tsx      Privacy Policy
  robots.ts, sitemap.ts, opengraph-image.tsx, icon.svg
components/
  Navbar, Hero, TrustStrip, About, Programs, LearningActivities, WhyChooseUs,
  CampusGallery, Events, Testimonials, AdmissionForm, FAQ, Contact, Footer,
  FloatingWhatsApp, ScrollAnimations (reveal, parallax, counters, butterflies, slide)
  illustrations/        original SVG art (decor, kids, scenes, program & activity art)
  ui/                   EnquiryButton, Gallery + lightbox, RatingStars, etc.
lib/
  constants.ts          ← ALL school information lives here
  validation.ts         Zod schema + Indian mobile validation
  whatsapp.ts           WhatsApp message + link builder
  enquiry-store.ts      lets any “Enquire” button preselect a program
public/images/          put real photos here
```

## 4. Updating school information

Edit **`lib/constants.ts`**. It is the only place you need to change. It holds:

- `SCHOOL`: name, tagline
- `CONTACT`: phone, WhatsApp number, address, Plus Code, coordinates
- `HOURS` / `OPENING_HOURS_SPEC`: opening hours (on the page and in structured data)
- `RATING`: Google rating and review count. **Update this when the numbers change.**
- `PROGRAMS`, `ACTIVITIES`, `WHY_US`, `FAQS`, `TESTIMONIALS`
- `LINKS.googleReviews`: paste the school's verified Google review link. While it is empty, the button says “Find Our Reviews on Google” and opens a Google Maps search for the school.
- `LINKS.social`: add verified Instagram, Facebook or YouTube URLs. Only links that are filled in appear in the footer.

## 5. School photos

Real school photos are in `public/images/` (`about/`, `campus/`, `celebrations/`). They were cropped from screenshots of the school's Google Maps photos, then enhanced and saved as WebP. Each one is listed in `lib/constants.ts` (`ABOUT_PHOTO`, `CAMPUS_GALLERY`, `CELEBRATIONS`).

To add or replace a photo:

1. Put the file in the right folder under `public/images/`. Landscape, about 1600–2200px wide, WebP or JPG.
2. Add an entry, or edit one, in `lib/constants.ts` with the `photo` path, a `title`, a `caption` and an accurate `alt` text. `position` (for example `"50% 30%"`) controls how the photo is cropped in its grid tile. The lightbox always shows the whole photo.
3. The galleries are laid out for 2 campus photos and 3 celebration photos (see `SPANS`/`GRID` in `components/ui/Gallery.tsx`). If you change how many photos there are, adjust those lists.

The original photos from the school will look sharper than these screenshot-based versions.
`next/image` resizes, lazy-loads and serves modern formats automatically. If `photo` is set to `null`, an illustration labelled “Illustration” appears in its place.

## 6. Admission enquiries

When a parent submits the form:

1. The form checks every field. Indian mobile numbers are accepted with or without `+91`, `0`, spaces or dashes.
2. A readable message is built and opened at `https://wa.me/919971646575?text=…`. **The parent still has to press Send in WhatsApp**, and the site says so. It never claims the message was sent, and it never says admission is confirmed.
3. If the browser blocks the pop-up, the parent gets an “Open WhatsApp to Send” button instead.
4. In the background, the same data is POSTed to `/api/enquiry`. That route forwards it to `ENQUIRY_WEBHOOK_URL` if one is set (see below).

Protections: a duplicate-submit cooldown, a hidden honeypot field, server-side validation and a simple per-IP rate limit.

## 7. Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical domain, e.g. `https://www.gmps.in`. Used for the canonical URL, sitemap, robots and Open Graph. On Vercel it falls back to the production domain. |
| `ENQUIRY_WEBHOOK_URL` | Optional | Server-only. Each enquiry is POSTed here as JSON, for example to a Google Apps Script that adds a row to a Sheet, or a Zapier/Make/Pipedream flow that sends an email. |
| `ENQUIRY_WEBHOOK_SECRET` | Optional | Sent as the `X-Webhook-Secret` header so the webhook can verify requests. |

No API keys are used in frontend code.

## 8. Deploying (GitHub → Vercel)

```bash
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

1. On vercel.com, click **Add New → Project** and import the repository. The defaults are correct (Framework: Next.js).
2. Under **Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL` (and the webhook variables if you use them).
3. Deploy, then add your custom domain under **Settings → Domains**.
4. Submit `https://<domain>/sitemap.xml` in Google Search Console. Check that the name, address and phone number on the site match the Google Business Profile exactly.

## 9. Accessibility and motion

- Every section uses semantic landmarks, and there is a skip link.
- Focus rings are visible. The accordion and carousel controls follow ARIA patterns, and the lightbox uses a native `<dialog>`.
- Form errors use text and an icon, not colour alone, and are announced to screen readers.
- If a visitor has **reduce motion** turned on, decorative animation, autoplay and parallax are switched off. Wandering butterflies also pause on very small screens.
