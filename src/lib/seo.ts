import { siteUrl } from "@/config/site";

export function pageHead(opts: { title: string; description: string; path: string; type?: string; image?: string; imageWidth?: number; imageHeight?: number }) {
  const image = siteUrl(opts.image ?? "/og-home.png");
  const url = siteUrl(opts.path);
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:type", content: opts.type ?? "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: String(opts.imageWidth ?? 1200) },
      { property: "og:image:height", content: String(opts.imageHeight ?? 630) },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: opts.title },
      { name: "twitter:description", content: opts.description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

