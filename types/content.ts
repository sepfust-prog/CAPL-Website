export type ImageAsset = {
  src: string;
  alt: string;
};

export type SeoFields = {
  metaTitle: string;
  metaDescription: string;
};

export type Solution = {
  slug: string;
  title: string;
  summary: string;
  icon: string;
  image: ImageAsset;
  content: string[];
  process: string[];
  benefits: string[];
  seo: SeoFields;
};

export type Plant = {
  slug: string;
  name: string;
  location: string;
  capacity: string;
  image: ImageAsset;
  specs: string[];
  sustainability: string[];
  gallery: ImageAsset[];
};

export type Person = {
  name: string;
  designation: string;
  bio: string;
  photo: ImageAsset;
  linkedin?: string;
};

export type Post = {
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  tags: string[];
  hero: ImageAsset;
  author: string;
  publishedAt: string;
  content: string[];
  seo: SeoFields;
};
