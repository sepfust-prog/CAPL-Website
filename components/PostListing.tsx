"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PostCard } from "@/components/Cards";
import type { Post } from "@/types/content";

export function PostListing({ posts, basePath }: { posts: Post[]; basePath: "/blogs" | "/articles" }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(posts.map((post) => post.category)))];
  const filtered = useMemo(() => posts.filter((post) => {
    const matchesCategory = category === "All" || post.category === category;
    const searchable = `${post.title} ${post.shortDescription} ${post.tags.join(" ")}`.toLowerCase();
    return matchesCategory && searchable.includes(query.toLowerCase());
  }), [category, posts, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-lg border border-forest-900/10 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between dark:border-white/10 dark:bg-white/8">
        <label className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-graphite/44 dark:text-white/44" size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by topic, tag, or keyword" className="focus-ring w-full rounded-full border border-forest-900/10 bg-white py-3 pl-11 pr-4 dark:border-white/10 dark:bg-white/10" />
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${category === item ? "bg-forest-900 text-white" : "bg-forest-50 text-forest-900 dark:bg-white/10 dark:text-white"}`}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => <PostCard key={post.slug} post={post} basePath={basePath} />)}
      </div>
    </div>
  );
}
