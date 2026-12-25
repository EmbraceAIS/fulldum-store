/** Journal post metadata, newest first. Slugs must match BLOG_SLUGS in site.ts. */
export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  published: string; // YYYY-MM-DD
  ogImage: string; // site path under public/
  /** Only when the image is not the standard 1200×630 card. */
  ogImageSize?: { width: number; height: number };
  kicker: string;
  /** Product the end-of-post button points to. */
  product: { slug: string; label: string };
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "kal-se-pakka-new-year-resolutions",
    title: "Kal Se Pakka: A Desi Guide to New Year Resolutions That Survive the First Week of January",
    description:
      "Why 'kal se pakka' is the national snooze button, how to shrink a New Year resolution into one small repeatable promise, and how to restart after a missed day without waiting for next January.",
    published: "2026-12-25",
    ogImage: "/mockups/caffeine-reset/mug.jpg",
    ogImageSize: { width: 1024, height: 1024 },
    kicker: "New Year",
    product: { slug: "caffeine-reset", label: "See Caffeine Reset" },
  },
  {
    slug: "holiday-gaming-mummy-called-come-downstairs",
    title: "\"Beta, Neeche Aao!\": A Desi Holiday Gamer's Guide to Mummy Calling You Downstairs Mid-Match",
    description:
      "Holiday gaming at home, decoded: why 'come downstairs' always lands in the deciding round, a simple truce with your parents, how to warn your squad before you vanish, and fair turn rules for cousins sharing one screen.",
    published: "2026-12-23",
    ogImage: "/mockups/mummy-called/mug.jpg",
    ogImageSize: { width: 1024, height: 1024 },
    kicker: "Desi December",
    product: { slug: "mummy-called", label: "See Mummy Called" },
  },
  {
    slug: "last-week-of-december-indian-office-survival-guide",
    title: "The Last Week of December in an Indian Office: A Desi Survival Guide to 'Let's Circle Back in Jan'",
    description:
      "Between 22 and 31 December, Indian offices agree that nothing happens till January. Decode 'circle back in Jan', survive the 3 PM chai run, close loose ends before the 24th, write an OOO that stops pings, and check leave lapse rules.",
    published: "2026-12-21",
    ogImage: "/mockups/leave-ticket/mug.jpg",
    ogImageSize: { width: 1024, height: 1024 },
    kicker: "Desi December",
    product: { slug: "leave-ticket", label: "See Leave Ticket" },
  },
  {
    slug: "december-night-out-cost-indian-metro-budget",
    title: "The Real Cost of 'Let's Just Catch Up': Why a December Night Out in an Indian Metro Costs 3x What You Planned",
    description:
      "Dinner for ₹1,200 a head quietly becomes ₹3,600. Where a December catch-up night in an Indian metro goes: GST vs service charge, cover charges, surge cabs, split-bill drama, and how to budget.",
    published: "2026-12-19",
    ogImage: "/mockups/emi-pe-rave/mug.jpg",
    ogImageSize: { width: 1024, height: 1024 },
    kicker: "Desi December",
    product: { slug: "emi-pe-rave", label: "See EMI Pe Rave" },
  },
  {
    slug: "long-weekends-2027-india-leave-planner",
    title: "Long Weekends 2027 in India: The Leave Planner (9 Days Off for 3 Leaves)",
    description:
      "Every 2027 holiday that lands on a weekend, the four free long weekends, the bridge days worth a leave, and the March plan that turns three leaves into nine days off.",
    published: "2026-12-17",
    ogImage: "/mockups/leave-ticket/mug.jpg",
    ogImageSize: { width: 1024, height: 1024 },
    kicker: "Leave season",
    product: { slug: "leave-ticket", label: "See Leave Ticket" },
  },
  {
    slug: "margazhi-music-season-chennai-first-timer-guide",
    title: "Margazhi Season in Chennai: A First-Timer's Guide to Kutcheris and Sabha Canteens",
    description:
      "Chennai's December music season, explained without the gyaan: 2026 dates, how a sabha day works, which concerts are free, canteen tips, kutcheri etiquette and a one-day plan.",
    published: "2026-12-15",
    ogImage: "/mockups/ammas-plate/mug.jpg",
    ogImageSize: { width: 1024, height: 1024 },
    kicker: "Desi December",
    product: { slug: "ammas-plate", label: "See Amma's Plate" },
  },
  {
    slug: "digital-arrest-scam-call-what-to-do",
    title: "Mummy Called. So Did 'the CBI': How to Spot a Digital Arrest Scam (and Teach Your Parents)",
    description:
      "There is no such thing as a digital arrest in Indian law. How the scam call works, the Ruko, Socho, Action lo rule, where to report it (1930, cybercrime.gov.in, Chakshu), and the five-minute talk to have with your parents.",
    published: "2026-12-13",
    ogImage: "/mockups/mummy-called/mug.jpg",
    ogImageSize: { width: 1024, height: 1024 },
    kicker: "Family group forward",
    product: { slug: "mummy-called", label: "See Mummy Called" },
  },
  {
    slug: "gulf-to-india-baggage-allowance-gift-suitcase",
    title: "One Bag for Me, the Rest Is Gifts: Gulf to India Baggage Allowance and Packing Rules",
    description:
      "Flying home from the Gulf this December? How many kg your fare really includes, why the power bank must go in your hand bag, the cardboard box rules, and how to pack the gift suitcase.",
    published: "2026-12-11",
    ogImage: "/mockups/one-bag-for-me/mug.jpg",
    ogImageSize: { width: 1024, height: 1024 },
    kicker: "Leave season",
    product: { slug: "one-bag-for-me", label: "See One Bag for Me" },
  },
  {
    slug: "gulf-annual-leave-air-ticket-explained",
    title: "Leave Ticket, Explained: Does Your Gulf Employer Have to Pay for Your Flight Home?",
    description:
      "Annual leave is the law in the UAE, Saudi Arabia and Qatar. The yearly ticket home usually isn't. What the labour laws say, the exit ticket, and 5 questions to ask HR.",
    published: "2026-12-09",
    ogImage: "/blog/og/gulf-annual-leave-air-ticket-explained.png",
    kicker: "Leave season",
    product: { slug: "leave-ticket", label: "See Leave Ticket" },
  },
  {
    slug: "chai-vs-coffee-caffeine-how-to-cut-back",
    title: "Chai vs Filter Coffee: How Much Caffeine Is in Your Cup (and How to Cut Back Without the Headache)",
    description:
      "Chai or filter coffee, which has more caffeine? Sourced numbers per cup, the 400 mg daily limit, why skipping your cup gives you a headache, and a slow desi way to cut back.",
    published: "2026-12-07",
    ogImage: "/blog/og/chai-vs-coffee-caffeine-how-to-cut-back.png",
    kicker: "Desi kitchen",
    product: { slug: "caffeine-reset", label: "See Caffeine Reset" },
  },
  {
    slug: "how-to-eat-on-a-banana-leaf",
    title: "How to Eat on a Banana Leaf (and Which Way to Fold It When You're Done)",
    description:
      "First wedding feast or sadya? Which way the banana leaf faces, what goes where, the order to eat in, how to refuse a refill, and the great fold-towards-or-away debate.",
    published: "2026-12-05",
    ogImage: "/blog/og/how-to-eat-on-a-banana-leaf.png",
    kicker: "Desi life",
    product: { slug: "ammas-plate", label: "See Amma's Plate" },
  },
  {
    slug: "arabic-coffee-gahwa-etiquette-guide",
    title: "Gahwa, Explained: A Desi's Guide to Arabic Coffee Etiquette in the Gulf",
    description:
      "First cup of gahwa at a Gulf office or majlis? What Arabic coffee is, the dallah and finjan, why the cup is only a quarter full, and how to shake it to say 'enough'.",
    published: "2026-12-03",
    ogImage: "/mockups/dallah-qahwa/mug.jpg",
    ogImageSize: { width: 1024, height: 1024 },
    kicker: "Gulf life",
    product: { slug: "dallah-qahwa", label: "See Coffee Brings Us Together" },
  },
  {
    slug: "what-does-dum-mean-in-dum-biryani",
    title: "What Does 'Dum' Mean in Dum Biryani? (And Why You Never Open the Lid)",
    description:
      "Dum means slow cooking in a sealed pot. Where dum pukht comes from, how the dough seal and low flame work, how long biryani stays on dum, and why opening the lid ruins it.",
    published: "2026-12-01",
    ogImage: "/mockups/on-dum/tee.jpg",
    ogImageSize: { width: 864, height: 1152 },
    kicker: "Desi kitchen",
    product: { slug: "on-dum", label: "See On Dum" },
  },
  {
    slug: "how-to-make-filter-coffee-at-home",
    title: "How to Make South Indian Filter Coffee at Home (and Why You Can't Rush the Drip)",
    description:
      "Filter coffee at home, step by step: the coffee-chicory blend, how much powder, the 15–20 minute drip, the milk ratio, the froth, and what to fix when it tastes weak or bitter.",
    published: "2026-11-29",
    ogImage: "/mockups/slow-pour/mug.jpg",
    ogImageSize: { width: 1024, height: 1024 },
    kicker: "Desi kitchen",
    product: { slug: "slow-pour", label: "See Slow Pour" },
  },
  {
    slug: "what-can-you-bring-to-india-duty-free",
    title: "Flying Home From the Gulf? What You Can Bring to India Duty-Free in 2026",
    description:
      "The 2026 baggage rules in plain words: the ₹75,000 gift allowance, the new 40g/20g gold jewellery limit, the free laptop, what's left out, and why families can't pool allowances.",
    published: "2026-11-27",
    ogImage: "/blog/og/what-can-you-bring-to-india-duty-free.png",
    kicker: "Leave season",
    product: { slug: "one-bag-for-me", label: "See One Bag for Me" },
  },
  {
    slug: "why-biryani-makes-you-sleepy",
    title: "Biryani Coma Is Real: Why a Big Biryani Lunch Makes You Sleepy",
    description:
      "That Sunday post-biryani nap has a medical name. Why a big biryani lunch makes you drowsy, how long a food coma lasts, the blood-to-stomach myth, and how to stay awake.",
    published: "2026-11-25",
    ogImage: "/blog/og/why-biryani-makes-you-sleepy.png",
    kicker: "Desi life",
    product: { slug: "biryani-coma", label: "See Biryani Coma" },
  },
  {
    slug: "what-to-wear-to-a-concert-in-india",
    title: "What to Wear to a Concert in India: The Desi December Survival Guide",
    description:
      "Concert season is here. What to wear to a December gig in India: shoes, layers, bags, and the one graphic tee that does the talking. Practical, desi, no fuss.",
    published: "2026-11-23",
    ogImage: "/blog/og/what-to-wear-to-a-concert-in-india.png",
    kicker: "Concert season",
    product: { slug: "emi-pe-rave", label: "See EMI Pe Rave" },
  },
];

export function blogPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
