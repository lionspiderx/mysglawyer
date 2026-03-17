# Product Requirements Document: MySG Lawyer Website

## 1. Overview

**Product Name:** MySG Lawyer
**Type:** Professional law firm website
**Target Launch:** Q2 2026
**Tech Stack:** Next.js (App Router) + React + Tailwind CSS

### 1.1 Purpose

Build a modern, professional website for a Singapore-based law firm that establishes credibility, showcases expertise, and converts potential clients into consultations.

### 1.2 Target Audience

- Individuals seeking legal representation or advice in Singapore
- Businesses looking for corporate legal services
- Referral partners and other legal professionals

### 1.3 Success Metrics

| Metric | Target |
|--------|--------|
| Monthly unique visitors | 5,000+ within 6 months |
| Contact form conversion rate | 3–5% |
| Average page load time | < 2 seconds |
| Mobile traffic bounce rate | < 40% |
| Google PageSpeed score | 90+ (mobile & desktop) |

---

## 2. Sitemap & Page Requirements

### 2.1 Pages

| Page | Route | Priority |
|------|-------|----------|
| Home | `/` | P0 |
| About / Our Firm | `/about` | P0 |
| Practice Areas (listing) | `/practice-areas` | P0 |
| Practice Area (detail) | `/practice-areas/[slug]` | P0 |
| Our Team (listing) | `/team` | P0 |
| Attorney Profile | `/team/[slug]` | P1 |
| Contact Us | `/contact` | P0 |
| Blog / Insights (listing) | `/blog` | P1 |
| Blog Post (detail) | `/blog/[slug]` | P1 |
| Privacy Policy | `/privacy` | P1 |
| Terms of Use | `/terms` | P1 |

### 2.2 Page Details

#### Home Page (`/`)
- Hero section with tagline, CTA button ("Book a Consultation")
- Brief firm introduction (2–3 sentences)
- Featured practice areas (3–4 cards with icons)
- Social proof section (testimonials or notable case outcomes)
- "Why Choose Us" value propositions (3–4 items)
- Latest blog posts (3 cards)
- Contact CTA banner

#### About Page (`/about`)
- Firm history and mission statement
- Core values
- Firm achievements / awards
- Office photo gallery

#### Practice Areas Listing (`/practice-areas`)
- Grid of practice area cards with icons and short descriptions
- Each card links to a detail page

#### Practice Area Detail (`/practice-areas/[slug]`)
- Detailed description of the practice area
- Key services offered within this area
- Relevant FAQs (accordion)
- CTA to contact the firm about this area

#### Team Listing (`/team`)
- Grid of attorney cards (photo, name, title, practice areas)
- Optional filter by practice area

#### Attorney Profile (`/team/[slug]`)
- Professional headshot
- Bio, education, bar admissions
- Practice areas and specializations
- Notable cases or publications
- Direct contact CTA

#### Contact Page (`/contact`)
- Contact form (name, email, phone, practice area dropdown, message)
- Office address with embedded Google Map
- Phone number and email
- Office hours

#### Blog Listing (`/blog`)
- Paginated list of articles with thumbnails, titles, excerpts, dates
- Category filter / tag filter
- Search functionality

#### Blog Post (`/blog/[slug]`)
- Article content (rich text / MDX)
- Author info with link to profile
- Related posts
- Social sharing buttons
- CTA banner

---

## 3. Functional Requirements

### 3.1 Contact / Intake Form (P0)

| Field | Type | Required |
|-------|------|----------|
| Full Name | Text | Yes |
| Email | Email | Yes |
| Phone | Tel | No |
| Practice Area | Dropdown | Yes |
| Brief Description | Textarea | Yes |
| Preferred Contact Method | Radio (Email / Phone) | Yes |

- Client-side validation with clear error messages
- Server-side validation and sanitization
- Email notification sent to firm on submission (via API route)
- Confirmation message / page shown to user
- Rate limiting to prevent spam (e.g., 5 submissions per IP per hour)
- Optional: reCAPTCHA or hCaptcha integration

### 3.2 Blog / Content Management (P1)

- Content authored in MDX files stored in the repository
- Frontmatter fields: title, slug, date, author, category, tags, excerpt, coverImage
- Static generation at build time via `generateStaticParams`
- Category and tag taxonomy pages
- RSS feed at `/feed.xml`

### 3.3 SEO & Metadata (P0)

- Dynamic `<title>` and `<meta description>` per page
- Open Graph and Twitter Card meta tags
- Structured data (JSON-LD) for:
  - Organization
  - LocalBusiness
  - Attorney (Person)
  - BlogPosting
  - BreadcrumbList
  - FAQPage (on practice area pages)
- XML sitemap at `/sitemap.xml`
- `robots.txt`
- Canonical URLs

### 3.4 Analytics (P1)

- Google Analytics 4 integration (via `@next/third-parties` or Script component)
- Google Search Console verification
- Event tracking for: form submissions, CTA clicks, phone number clicks

---

## 4. Non-Functional Requirements

### 4.1 Performance

- Lighthouse score: 90+ across all categories
- Static Site Generation (SSG) for all content pages
- Image optimization via `next/image` (WebP/AVIF, lazy loading, responsive srcsets)
- Font optimization via `next/font`
- Minimal JavaScript bundle — avoid heavy client-side libraries

### 4.2 Accessibility

- WCAG 2.1 AA compliance
- Semantic HTML throughout
- Keyboard navigable (focus management, skip links)
- Sufficient color contrast ratios
- Alt text on all images
- ARIA labels where appropriate

### 4.3 Responsive Design

- Mobile-first approach
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
- Touch-friendly tap targets (min 44x44px)
- Collapsible mobile navigation (hamburger menu)

### 4.4 Security

- HTTPS enforced
- Content Security Policy headers
- Input sanitization on all form endpoints
- Rate limiting on API routes
- No sensitive data in client-side code
- Dependency auditing (`npm audit`)

### 4.5 Hosting & Deployment

- **Platform:** Vercel (recommended for Next.js)
- **Domain:** Custom domain with SSL
- **CI/CD:** Automatic deployments from `main` branch
- **Preview deployments:** On every pull request

---

## 5. Technical Architecture

### 5.1 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14+ (App Router) |
| UI | React 18+ |
| Styling | Tailwind CSS |
| Content | MDX (local files) |
| Forms | React Hook Form + Zod validation |
| Email | Resend or Nodemailer (via API route) |
| Analytics | Google Analytics 4 |
| Deployment | Vercel |
| Package Manager | pnpm |

### 5.2 Project Structure

```
mysglawyer/
├── public/
│   ├── images/
│   ├── fonts/
│   ├── robots.txt
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout (header, footer)
│   │   ├── page.tsx            # Home page
│   │   ├── about/
│   │   ├── practice-areas/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   ├── team/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   ├── contact/
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   ├── privacy/
│   │   ├── terms/
│   │   ├── sitemap.ts
│   │   └── feed.xml/
│   ├── components/
│   │   ├── ui/                 # Reusable UI primitives
│   │   ├── layout/             # Header, Footer, Navigation
│   │   └── sections/           # Page-specific sections
│   ├── content/
│   │   ├── practice-areas/     # MDX files
│   │   ├── team/               # MDX or JSON files
│   │   └── blog/               # MDX files
│   ├── lib/
│   │   ├── content.ts          # Content loading utilities
│   │   ├── metadata.ts         # SEO helpers
│   │   └── schema.ts           # Zod schemas
│   └── styles/
│       └── globals.css
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
├── package.json
└── PRD.md
```

### 5.3 Data Model

**Practice Area:**
```
- slug: string
- title: string
- description: string
- icon: string
- content: MDX
- faqs: { question: string, answer: string }[]
- order: number
```

**Team Member:**
```
- slug: string
- name: string
- title: string
- photo: string
- bio: MDX
- education: string[]
- barAdmissions: string[]
- practiceAreas: string[]
- email: string
- phone?: string
- order: number
```

**Blog Post:**
```
- slug: string
- title: string
- date: string (ISO 8601)
- author: string (team member slug)
- category: string
- tags: string[]
- excerpt: string
- coverImage: string
- content: MDX
- published: boolean
```

---

## 6. Design Requirements

### 6.1 Visual Identity

- **Color Palette:**
  - Primary: Deep navy (#1B2A4A) — trust, authority
  - Secondary: Gold/amber (#C5A55A) — prestige, quality
  - Neutral: Slate grays for text and backgrounds
  - Accent: White and off-white for clean spacing
- **Typography:**
  - Headings: Serif font (e.g., Playfair Display or Lora) — traditional, authoritative
  - Body: Sans-serif font (e.g., Inter or Source Sans 3) — modern, readable
- **Imagery:**
  - Professional photography (office, team, Singapore skyline)
  - Minimal use of stock photos
  - Consistent aspect ratios and treatment

### 6.2 UI Components

- **Navigation:** Sticky top bar with logo, menu items, and "Contact Us" CTA button
- **Buttons:** Primary (navy bg, white text), Secondary (outlined), Ghost
- **Cards:** Consistent padding, subtle shadow, hover state
- **Forms:** Floating labels or top-aligned labels, inline validation
- **Footer:** Multi-column with links, contact info, social media, copyright

---

## 7. Milestones & Phases

### Phase 1 — Foundation (P0)
- [ ] Project setup (Next.js, Tailwind, TypeScript, linting)
- [ ] Root layout (Header, Footer, Navigation)
- [ ] Home page
- [ ] About page
- [ ] Practice Areas (listing + detail pages)
- [ ] Team page (listing)
- [ ] Contact page with working form
- [ ] SEO setup (metadata, sitemap, robots.txt, JSON-LD)
- [ ] Responsive design across all pages
- [ ] Deploy to Vercel

### Phase 2 — Content & Polish (P1)
- [ ] Attorney profile pages
- [ ] Blog system (listing + detail + categories)
- [ ] RSS feed
- [ ] Analytics integration
- [ ] Privacy Policy and Terms pages
- [ ] Performance optimization pass
- [ ] Accessibility audit and fixes

### Phase 3 — Enhancements (P2)
- [ ] Booking/scheduling integration (e.g., Calendly embed)
- [ ] Live chat widget
- [ ] Multi-language support (English + Mandarin)
- [ ] Client testimonials carousel
- [ ] Newsletter signup integration
- [ ] A/B testing on key CTAs

---

## 8. Out of Scope (v1)

- Client login / portal
- Case management system
- Payment processing
- Document upload/sharing
- CRM integration
- Native mobile app
