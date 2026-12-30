# Anshu Dev Studio

An independent, founder-led development website for Anshu Kumari in Bengaluru, India. The site focuses on business websites and landing pages, custom web applications, and support or improvements for existing products.

## Local development

```bash
npm install
npm run dev
```

## Inquiry email configuration

The inquiry API sends email with Resend when all of the following production environment variables are configured:

- `RESEND_API_KEY` — private Resend API key
- `INQUIRY_TO_EMAIL` — address that receives project inquiries
- `INQUIRY_FROM_EMAIL` — verified sender address for the Resend account
- `NEXT_PUBLIC_SITE_URL` — real HTTPS production origin for canonical metadata and sitemap URLs

Without the email variables, the API returns a service-unavailable response. The form does not claim that an inquiry was sent. Do not commit `.env.local` or expose the API key to browser code.

## Content and pricing

Core services, pricing estimates, process steps, FAQs and commercial notes are centralized in `app/data.ts`. Starting prices are editable there. The pricing page explains assumptions, scope and exclusions.

The Projects page links to the portfolio supplied by the founder. It does not present unverified roles, client projects or outcomes. Add a case study only after its project details and images are confirmed.

## Production

```bash
npm run build
npm run start
```

Configure the environment variables above on the hosting provider and set `NEXT_PUBLIC_SITE_URL` after the production domain is known. The sitemap includes the site routes only when that real origin is configured.
