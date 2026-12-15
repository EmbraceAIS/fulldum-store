import { Link } from "@tanstack/react-router";

const ACADEMY = "https://musicacademymadras.in/";
const CHENNAI2GO = "https://chennai2go.in/blog/margazhi-music-season-2026-chennai-guide";
const DISCOGRAPHY = "https://discography.in/articles/chennai-music-season-2026";
const KALAKSHETRA = "https://www.kalakshetra.in/";

export const faq = [
  {
    q: "When is the Chennai Margazhi music season in 2026?",
    a: "The Tamil month of Margazhi runs from 16 December 2026 to 14 January 2027. The busiest stretch is 15 December 2026 to 1 January 2027, the dates of the Music Academy's 100th annual concerts, but many sabhas started their festivals in early December.",
  },
  {
    q: "Are Margazhi season concerts free?",
    a: "Many are. Most sabhas keep their morning and early-afternoon slots free and ticket only the evening concerts by senior artistes. At the Music Academy, the three daytime slots (9 am, 11.45 am and 1.30 pm) are non-ticketed.",
  },
  {
    q: "Can I eat at a sabha canteen without a concert ticket?",
    a: "Yes. The season canteens are run by caterers and are open to anyone, ticket or not. Expect tiffin and filter coffee in the morning and evening and a banana-leaf lunch at midday. Lunch queues peak between 12.30 and 1.30 pm.",
  },
  {
    q: "Do I need to know Carnatic music to enjoy a kutcheri?",
    a: "No. Start with a short free afternoon concert, preferably instrumental (veena, violin or flute), or a morning lecture-demonstration where the artiste explains what they are doing. Leave between pieces, never in the middle of one.",
  },
];

export function Body() {
  return (
    <>
      <p>
        Every December, Chennai does something no other Indian city does. While the rest of the country is planning
        New Year parties, a big part of Chennai is planning which kutcheri to catch at 4 pm, and, more importantly,
        which sabha canteen to have lunch at before it. Uncles carry season tickets like cricket fans carry jerseys.
        Paatis can tell you a raga in three notes. And somewhere in the queue for ghee roast, a first-timer is
        wondering what exactly is going on.
      </p>
      <p>
        If that's you, welcome. This is the Margazhi season, and you don't need to know a single raga to enjoy it.
        Here's the no-gyaan guide.
      </p>

      <h2>What the Margazhi season actually is</h2>
      <p>
        Margazhi is a Tamil month. In 2026 it runs from <strong>16 December to 14 January 2027</strong>, ending
        with Pongal. Around it, Chennai's sabhas (members' cultural societies that put on concerts) stage a
        weeks-long festival of Carnatic music, Bharatanatyam, harikatha, lecture-demonstrations and Tamil theatre,
        from morning to night.
      </p>
      <p>
        This year is a big one. <a href={ACADEMY} target="_blank" rel="noopener">The Music Academy</a>, the
        festival's flagship, holds its <strong>100th annual conference and concerts from 15 December 2026 to
        1 January 2027</strong>, according to{" "}
        <a href={DISCOGRAPHY} target="_blank" rel="noopener">Discography's season round-up</a> and{" "}
        <a href={CHENNAI2GO} target="_blank" rel="noopener">chennai2go's season guide</a>. The tradition goes back to
        a December music festival held in Madras in 1927. Plenty of other sabhas began their own series in early
        December and some run into January, so there is something on almost every day.
      </p>

      <h2>How a sabha day works</h2>
      <p>The times change from hall to hall, but the pattern is the same almost everywhere:</p>
      <ul>
        <li>
          <strong>Morning:</strong> lecture-demonstrations, where musicians explain a raga, a composer or a
          technique. Usually free, and honestly the best way in for a newbie.
        </li>
        <li>
          <strong>Late morning to early afternoon:</strong> concerts by younger and mid-career artistes, usually
          90 minutes to two hours, and free at most sabhas. At the Music Academy, the 9 am, 11.45 am and 1.30 pm
          slots are non-ticketed.
        </li>
        <li>
          <strong>From about 4 pm:</strong> the prime slots for senior artistes. These are ticketed, and the big
          names sell out.
        </li>
      </ul>
      <p>
        So yes: you can spend an entire day at the season, hear three or four concerts, and pay only for lunch and
        coffee.
      </p>

      <h2>The real headliner: the sabha canteen</h2>
      <p>
        Ask any Chennai regular and they'll admit it. Half the season is the food. Each major sabha hands its canteen
        to a well-known caterer for the season, the kind who normally does big weddings. Expect idli, dosa, vada,
        pongal and filter coffee in the morning and evening, and a full <strong>banana-leaf lunch</strong> at
        midday. The canteens are open to anyone, with or without a concert ticket.
      </p>
      <p>
        The caterers can change from year to year, and the city takes the reviews seriously. Our only tips:
      </p>
      <ol>
        <li>
          <strong>Beat the lunch rush.</strong> Queues are longest between 12.30 and 1.30 pm. Eat at noon or after
          1.45.
        </li>
        <li>
          <strong>Coffee between concerts, not during.</strong> The canteen is where the post-concert analysis
          happens. Listen in; you'll learn more than from any app.
        </li>
        <li>
          <strong>Know your leaf manners.</strong> If you've never eaten a full meal on a banana leaf, read{" "}
          <Link to="/blog/$slug" params={{ slug: "how-to-eat-on-a-banana-leaf" }}>
            how to eat on a banana leaf (and which way to fold it)
          </Link>{" "}
          before you sit down. The paati next to you will notice.
        </li>
      </ol>

      <h2>Kutcheri etiquette, so nobody gives you the look</h2>
      <ul>
        <li>
          <strong>Be on time.</strong> Concerts start punctually. If you're late, wait at the door until the piece
          ends.
        </li>
        <li>
          <strong>Leave between pieces, never mid-song.</strong> Staying for just one slot is totally fine.
        </li>
        <li>
          <strong>Phone on silent, no recording</strong> unless the sabha says it's allowed.
        </li>
        <li>
          <strong>Clap at the end of a piece.</strong> You'll also see regulars keeping taalam with their hands.
          That's part of the show, not a cue to join in loudly.
        </li>
        <li>
          <strong>Carry a shawl.</strong> The halls are heavily air-conditioned. Chennai "winter" is outside; the
          real winter is in the auditorium.
        </li>
        <li>
          <strong>No dress code.</strong> You'll see a lot of silk sarees and veshtis in the evening, but jeans
          won't get you thrown out.
        </li>
      </ul>

      <h2>A first-timer's day plan</h2>
      <ol>
        <li>
          <strong>Early morning, Mylapore:</strong> walk the Mada streets around the Kapaleeshwarar temple while the
          Margazhi kolams are fresh. Households draw big rice-flour patterns at dawn all month.
        </li>
        <li>
          <strong>11 am, TTK Road:</strong> sit in on a free late-morning concert at the Music Academy or Narada Gana
          Sabha, about a kilometre apart.
        </li>
        <li>
          <strong>Noon:</strong> canteen lunch, before the rush.
        </li>
        <li>
          <strong>2 pm:</strong> a free instrumental concert. Veena, violin or flute is easier on new ears than a
          long vocal recital.
        </li>
        <li>
          <strong>4 pm:</strong> filter coffee, then decide: a ticketed evening concert, or a free programme back in
          Mylapore.
        </li>
        <li>
          <strong>Another evening:</strong> dance. <a href={KALAKSHETRA} target="_blank" rel="noopener">Kalakshetra</a>{" "}
          in Thiruvanmiyur lists its annual art festival for 18 to 27 December 2026, at 6 pm.
        </li>
      </ol>
      <p>
        Two practical things: evening traffic between 5.30 and 7.30 pm is slow, so keep two venues in the same
        neighbourhood. And the tail of the north-east monsoon can still bring rain in December, so carry an
        umbrella along with that shawl.
      </p>

      <h2>Tickets, quickly</h2>
      <p>
        The Music Academy's season tickets closed on 10 December, but daily tickets go on sale two days before each
        performance, online and at the counter. Other sabhas sell daily tickets at their counters, and some list
        concerts on ticketing sites. Free slots need no booking: walk in, and for popular ones, arrive 20 to 30
        minutes early. Prices vary by sabha and seat, so check the sabha's own counter or website; we haven't listed
        any here.
      </p>

      <h2>The FullDum takeaway</h2>
      <p>
        The season has one unwritten rule, and every South Indian amma would approve of it: whatever is on your leaf
        at the canteen, you finish it. We made a{" "}
        <Link to="/product/$slug" params={{ slug: "ammas-plate" }}>
          tee and a mug for exactly that feeling
        </Link>
        : Amma's Plate, 100% cleared. It's ₹799 for the tee and ₹449 for the mug, printed to order in India and
        shipped in 5–9 days. And if the canteen coffee ruins every other coffee for you, here's{" "}
        <Link to="/blog/$slug" params={{ slug: "how-to-make-filter-coffee-at-home" }}>
          how to make South Indian filter coffee at home
        </Link>
        .
      </p>
      <p>
        Dates and details here are from the Music Academy's published schedule as reported by Discography (2 December
        2026), chennai2go's 2026 season guide and Kalakshetra's website, checked on 15 December 2026. Schedules can
        change, so check the day's listings before you go.
      </p>
    </>
  );
}
