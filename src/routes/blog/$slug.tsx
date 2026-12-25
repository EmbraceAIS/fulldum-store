import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import type { ComponentType } from "react";
import { blogPost } from "@/config/blog";
import { siteUrl } from "@/config/site";
import { pageHead } from "@/lib/seo";
import * as concertOutfits from "@/content/blog/what-to-wear-to-a-concert-in-india";
import * as biryaniComa from "@/content/blog/why-biryani-makes-you-sleepy";
import * as dutyFree from "@/content/blog/what-can-you-bring-to-india-duty-free";
import * as filterCoffee from "@/content/blog/how-to-make-filter-coffee-at-home";
import * as dumMeaning from "@/content/blog/what-does-dum-mean-in-dum-biryani";
import * as gahwa from "@/content/blog/arabic-coffee-gahwa-etiquette-guide";
import * as bananaLeaf from "@/content/blog/how-to-eat-on-a-banana-leaf";
import * as chaiVsCoffee from "@/content/blog/chai-vs-coffee-caffeine-how-to-cut-back";
import * as leaveTicket from "@/content/blog/gulf-annual-leave-air-ticket-explained";
import * as giftSuitcase from "@/content/blog/gulf-to-india-baggage-allowance-gift-suitcase";
import * as digitalArrest from "@/content/blog/digital-arrest-scam-call-what-to-do";
import * as margazhi from "@/content/blog/margazhi-music-season-chennai-first-timer-guide";
import * as longWeekends from "@/content/blog/long-weekends-2027-india-leave-planner";
import * as decemberNightOut from "@/content/blog/december-night-out-cost-indian-metro-budget";
import * as lastWeekDecember from "@/content/blog/last-week-of-december-indian-office-survival-guide";
import * as holidayGaming from "@/content/blog/holiday-gaming-mummy-called-come-downstairs";
import * as kalSePakka from "@/content/blog/kal-se-pakka-new-year-resolutions";
import { formatDate } from "./index";

type PostModule = { Body: ComponentType; faq: { q: string; a: string }[] };

const CONTENT: Record<string, PostModule> = {
  "what-to-wear-to-a-concert-in-india": concertOutfits,
  "why-biryani-makes-you-sleepy": biryaniComa,
  "what-can-you-bring-to-india-duty-free": dutyFree,
  "how-to-make-filter-coffee-at-home": filterCoffee,
  "what-does-dum-mean-in-dum-biryani": dumMeaning,
  "arabic-coffee-gahwa-etiquette-guide": gahwa,
  "how-to-eat-on-a-banana-leaf": bananaLeaf,
  "chai-vs-coffee-caffeine-how-to-cut-back": chaiVsCoffee,
  "gulf-annual-leave-air-ticket-explained": leaveTicket,
  "gulf-to-india-baggage-allowance-gift-suitcase": giftSuitcase,
  "digital-arrest-scam-call-what-to-do": digitalArrest,
  "margazhi-music-season-chennai-first-timer-guide": margazhi,
  "long-weekends-2027-india-leave-planner": longWeekends,
  "december-night-out-cost-indian-metro-budget": decemberNightOut,
  "last-week-of-december-indian-office-survival-guide": lastWeekDecember,
  "holiday-gaming-mummy-called-come-downstairs": holidayGaming,
  "kal-se-pakka-new-year-resolutions": kalSePakka,
};

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blogPost(params.slug);
    if (!post || !CONTENT[params.slug]) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found — FullDum" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.post;
    const faq = CONTENT[params.slug]?.faq ?? [];
    const base = pageHead({ title: `${p.title} — FullDum`, description: p.description, path: `/blog/${p.slug}`, type: "article", image: p.ogImage, imageWidth: p.ogImageSize?.width, imageHeight: p.ogImageSize?.height });
    const scripts = [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          description: p.description,
          image: siteUrl(p.ogImage),
          datePublished: p.published,
          dateModified: p.published,
          mainEntityOfPage: siteUrl(`/blog/${p.slug}`),
          author: { "@type": "Organization", name: "FullDum", url: siteUrl("/") },
          publisher: { "@type": "Organization", name: "FullDum", logo: { "@type": "ImageObject", url: siteUrl("/favicon-512.png") } },
        }),
      },
    ];
    if (faq.length)
      scripts.push({
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }),
      });
    return { ...base, meta: [...base.meta, { property: "article:published_time", content: p.published }], scripts };
  },
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  const { Body, faq } = CONTENT[post.slug]!;
  return (
    <article className="mx-auto max-w-6xl px-5 pt-8">
      <nav aria-label="Breadcrumb" className="kicker text-muted-foreground">
        <Link to="/blog" className="hover:text-foreground">Journal</Link> / <span>{post.kicker}</span>
      </nav>
      <header className="mt-6 max-w-3xl">
        <p className="kicker text-muted-foreground">{post.kicker} · {formatDate(post.published)}</p>
        <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">{post.title}</h1>
        <div className="rule-turmeric mt-5" />
      </header>
      <div className="prose-fd mt-8">
        <Body />
        {faq.length > 0 && (
          <section aria-labelledby="faq">
            <h2 id="faq">Quick answers</h2>
            {faq.map((f) => (
              <div key={f.q}>
                <h3 className="mt-5 font-semibold text-foreground">{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
        )}
      </div>
      <div className="mt-12 flex flex-wrap gap-3">
        <Link to="/product/$slug" params={{ slug: post.product.slug }} className="btn-ink">{post.product.label}</Link>
        <Link to="/shop" className="btn-line">All prints</Link>
      </div>
    </article>
  );
}
