const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

type FetchOptions = {
  next?: {
    revalidate?: number;
    tags?: string[];
  };
};

export async function fetchStrapi<T>(path: string, options: FetchOptions = {}): Promise<T | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api${path}`, {
      headers: {
        ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {})
      },
      next: options.next ?? { revalidate: 300 }
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function submitLead(payload: Record<string, string>) {
  const response = await fetch(`${STRAPI_URL}/api/contact-leads`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {})
    },
    body: JSON.stringify({ data: payload })
  });

  if (!response.ok) {
    throw new Error("Unable to submit lead");
  }

  return response.json();
}
