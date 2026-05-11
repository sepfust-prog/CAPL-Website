"use client";

import { useEffect, useState } from "react";
import { Linkedin, Mail, Twitter } from "lucide-react";

export function ShareButtons({ title }: { title: string }) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex gap-2">
      <a aria-label="Share on LinkedIn" className="grid h-10 w-10 place-items-center rounded-full bg-forest-50 text-forest-900 dark:bg-white/10 dark:text-white" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}><Linkedin size={18} /></a>
      <a aria-label="Share on X" className="grid h-10 w-10 place-items-center rounded-full bg-forest-50 text-forest-900 dark:bg-white/10 dark:text-white" href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}><Twitter size={18} /></a>
      <a aria-label="Share by email" className="grid h-10 w-10 place-items-center rounded-full bg-forest-50 text-forest-900 dark:bg-white/10 dark:text-white" href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}><Mail size={18} /></a>
    </div>
  );
}
