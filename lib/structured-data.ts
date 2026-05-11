export function organizationSchema() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://capl.example.com";

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Cuttack Agrivet Private Limited",
    alternateName: "CAPL",
    url: siteUrl,
    description: "Sustainable ethanol manufacturing and green energy company.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cuttack",
      addressRegion: "Odisha",
      addressCountry: "IN"
    },
    sameAs: ["https://www.linkedin.com"]
  };
}

export function articleSchema(post: { title: string; shortDescription: string; publishedAt: string; author: string; hero: { src: string } }, path: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://capl.example.com";

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.shortDescription,
    image: post.hero.src,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author
    },
    publisher: {
      "@type": "Organization",
      name: "CAPL"
    },
    mainEntityOfPage: `${siteUrl}${path}`
  };
}
