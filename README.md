# CAPL Website

Premium corporate website architecture for CAPL - Cuttack Agrivet Private Limited.

## Stack

- Next.js App Router with React Server Components
- Tailwind CSS and Framer Motion
- Strapi headless CMS architecture under `cms/`
- ISR-ready data services with local fallback content
- SEO metadata, Open Graph, robots, sitemap, and JSON-LD

## Run Frontend

```bash
npm install
npm run dev
```

Create `.env.local` from `.env.example`.

## Strapi

The `cms/` folder contains content model blueprints and setup notes. Create a Strapi v5 app in `cms/`, then implement the content types from `cms/schemas`.

```bash
npx create-strapi-app@latest cms --typescript
```

Enable draft/publish, media library, authenticated public read APIs, and the contact lead create endpoint.

## Deployment

Deploy the frontend to Vercel/Netlify and Strapi to Render, Railway, DigitalOcean, AWS, or a managed Node host. Set:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_STRAPI_URL`
- `STRAPI_API_TOKEN`

