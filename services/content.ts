import { articles, blogs, plants, solutions, team } from "@/lib/content";
import { fetchStrapi } from "@/services/strapi";

type StrapiList<T> = {
  data: T[];
};

export async function getSolutions() {
  const response = await fetchStrapi<StrapiList<unknown>>("/solutions?populate=*", { next: { revalidate: 300, tags: ["solutions"] } });
  return response?.data?.length ? response.data : solutions;
}

export async function getPlants() {
  const response = await fetchStrapi<StrapiList<unknown>>("/plants?populate=*", { next: { revalidate: 300, tags: ["plants"] } });
  return response?.data?.length ? response.data : plants;
}

export async function getTeamMembers() {
  const response = await fetchStrapi<StrapiList<unknown>>("/team-members?populate=*&sort=sortOrder:asc", { next: { revalidate: 300, tags: ["team"] } });
  return response?.data?.length ? response.data : team;
}

export async function getBlogs() {
  const response = await fetchStrapi<StrapiList<unknown>>("/blogs?populate=*&sort=publishDate:desc", { next: { revalidate: 300, tags: ["blogs"] } });
  return response?.data?.length ? response.data : blogs;
}

export async function getArticles() {
  const response = await fetchStrapi<StrapiList<unknown>>("/articles?populate=*&sort=publishDate:desc", { next: { revalidate: 300, tags: ["articles"] } });
  return response?.data?.length ? response.data : articles;
}
