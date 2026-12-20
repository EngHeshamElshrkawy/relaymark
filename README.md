# Relaymark: SaaS waitlist landing page

A demo landing page for a fictional SaaS product, built with **Next.js** (App Router), **TypeScript** and **Tailwind CSS**. Ready to deploy on Vercel.

![Desktop screenshot](docs/desktop.png)

## Features

- Responsive layout for mobile, tablet and desktop
- Hero, product preview, features, how it works, FAQ and call-to-action sections
- Working waitlist form with client and server validation (`/api/waitlist`)
- SEO metadata and Open Graph tags
- Static-first: every page except the form endpoint is prerendered

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where signups go

By default, signups are logged on the server. Set `WAITLIST_WEBHOOK_URL` to forward each signup as JSON to Google Sheets (via Apps Script), Make, Zapier, n8n or any webhook.
