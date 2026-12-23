# L & N Tech website (Next.js)

PLC programming, robotics, machine troubleshooting, plus a smaller software development section.

## Run it
```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL to your real domain
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Edit these first
- `src/lib/site.ts` : phone, email, city, keywords (placeholders are kept out of search markup until you replace them)
- `src/lib/services.ts` : every service page, its text and FAQs. Add an entry and a new page, sitemap entry and schema appear automatically.
- `src/app/layout.tsx` : uncomment `verification` and paste your Google Search Console code.

## SEO included
Unique title and description per page, canonical URLs, Open Graph and Twitter cards, generated social image,
sitemap.xml, robots.txt, JSON-LD (business, website, services, FAQ, breadcrumbs), semantic headings,
static pre-rendered HTML, self-hosted fonts, skip link, mobile viewport and theme colour.

## After launch
1. Set the real domain in `.env.local` and on your host.
2. Add the site to Google Search Console and submit `/sitemap.xml`.
3. Create a Google Business Profile with the same name, phone and address.
