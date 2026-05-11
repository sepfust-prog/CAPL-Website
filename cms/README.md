# CAPL Strapi CMS Architecture

Create the Strapi application in this folder:

```bash
npx create-strapi-app@latest cms --typescript
```

Use the schemas in `cms/schemas` to create collection types and single types. Enable draft/publish for all editorial content, media library uploads, role permissions, API tokens, and public read access for published entries.

`cms/strapi-blueprint.json` summarizes the production CMS model, permissions, required plugins, and environment variables for implementation.

## Content Types

- Blogs
- Articles
- Solutions
- Plants
- Team Members
- Testimonials
- Media Gallery
- Home Page Sections
- ESG Data
- Certifications
- Contact Leads

## Recommended Plugins

- Upload media library
- Users and permissions
- Internationalization if CAPL later needs multilingual content
- Rich text/editor plugin of choice

## API Notes

Frontend service base URL: `NEXT_PUBLIC_STRAPI_URL`

Contact form posts to:

```text
POST /api/contact-leads
```

Blog listing example:

```text
GET /api/blogs?populate=*&sort=publishDate:desc
```

Solution detail example:

```text
GET /api/solutions?filters[slug][$eq]=ethanol-manufacturing&populate=*
```
