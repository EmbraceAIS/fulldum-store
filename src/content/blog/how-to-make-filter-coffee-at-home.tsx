import { Link } from "@tanstack/react-router";

export const faq = [
  {
    q: "How much coffee powder do I need for South Indian filter coffee?",
    a: "For a standard home filter, about 3 to 4 tablespoons of filter coffee powder in the top chamber, with just-off-the-boil water poured in up to the brim. That gives enough decoction for two or three tumblers.",
  },
  {
    q: "How long should the decoction take to drip?",
    a: "Around 15 to 20 minutes. If it is done in five minutes, the grind is too coarse or the disc is not seated, and the decoction will be weak. If it is still dripping after half an hour, the powder is too fine or packed too hard.",
  },
  {
    q: "What is the right ratio of decoction to milk?",
    a: "Start with 1 part decoction to 3 parts hot milk for a strong cup, or 1 to 4 for a milder one, and add sugar to taste. Adjust from there.",
  },
  {
    q: "Why is there chicory in filter coffee powder?",
    a: "Chicory root makes the decoction darker and thicker and adds a bittersweet edge. 80:20 coffee to chicory is the most common blend. In India, a coffee-chicory mixture must contain at least 51% coffee by mass, and the label must state both percentages, so check the pack.",
  },
];

export function Body() {
  return (
    <>
      <p>
        Every South Indian house has one person who makes the coffee. Not "a" coffee. <em>The</em> coffee. They wake up
        before everyone else, put the steel filter together without looking, pour the water, and then do the most
        important step of all: they walk away and leave it alone.
      </p>
      <p>
        That last part is where most of us fail. We lift the lid, we press the disc, we shake the filter like it owes
        us money. Then we wonder why the decoction tastes like brown water. So here is the whole thing, step by step,
        including the waiting.
      </p>

      <h2>What you need</h2>
      <ul>
        <li>
          <strong>A South Indian coffee filter.</strong> Two stacked steel (or brass) cylinders: the top one has tiny
          holes in its base, plus a pressing disc with a handle, and a lid. The coffee that collects in the bottom
          chamber is the decoction.
        </li>
        <li>
          <strong>Filter coffee powder,</strong> about 3 to 4 tablespoons for a regular home filter.
        </li>
        <li><strong>Water</strong> just off the boil.</li>
        <li><strong>Full-cream milk</strong> and sugar to taste.</li>
        <li>
          <strong>A tumbler and dabara</strong> (davara), the steel cup and the wide bowl it sits in. Not strictly
          needed, but the froth is half the point.
        </li>
      </ul>

      <h2>Pick the powder first: coffee and chicory</h2>
      <p>
        Most filter coffee powder you buy is a blend of coffee and chicory, a roasted root that makes the decoction
        darker and thicker and gives it that slightly bittersweet edge people grow up with. The most common blend is{" "}
        <strong>80:20 coffee to chicory</strong>, and it's a good place to start. More chicory gives a darker, milder cup
        with less caffeine, because chicory itself has none. Purists drink it with no chicory at all.
      </p>
      <p>
        Read the label. Under India's food safety rules, a coffee-chicory mixture has to contain at least 51% coffee by
        mass, and the pack has to declare both percentages. The{" "}
        <a
          href="https://www.fssai.gov.in/upload/advisories/2021/11/6195ef50cb7b3Letter_Compliance_Coffee_Chicory_18_11_2021.pdf"
          target="_blank"
          rel="noopener"
        >
          FSSAI
        </a>{" "}
        has also told regulators that a coffee-chicory mix can't be sold as "pure coffee". So if a pack says pure and
        also says chicory, something is off.
      </p>
      <p>
        Grind matters as much as the blend. Filter coffee powder should be <strong>medium-fine</strong>: too coarse and
        the water runs straight through, too fine and it chokes the filter and turns bitter.
      </p>

      <h2>How to make the decoction</h2>
      <ol>
        <li>
          <strong>Warm the filter.</strong> Rinse both chambers with hot water and tip it out. A cold steel filter cools
          the water and slows everything down.
        </li>
        <li>
          <strong>Add the powder.</strong> Spoon 3 to 4 tablespoons into the top chamber and level it with a gentle tap.
        </li>
        <li>
          <strong>Place the disc and press lightly.</strong> Just until it sits on the powder. Do not pack it down hard.
          This is the single most common mistake.
        </li>
        <li>
          <strong>Pour in the water.</strong> Use water that has just come off the boil and stood for a few seconds,
          and fill the top chamber to the brim. Close the lid.
        </li>
        <li>
          <strong>Walk away for 15 to 20 minutes.</strong> Don't lift the lid. Don't press the disc again. Don't shake
          it. Make the bed, read the paper, argue with the WhatsApp group. The first decoction is the strongest, and it
          can't be hurried.
        </li>
      </ol>
      <p>
        No filter at home? Line a fine sieve with a clean muslin cloth, set it over a bowl, add the powder and pour the
        water slowly over it. The decoction will be lighter, but it works for a weekend away.
      </p>

      <h2>Milk, sugar and the famous froth</h2>
      <p>
        Heat the milk until it's steaming and just starting to rise. Put the decoction in the tumbler, add sugar, then
        the hot milk. A good starting point is <strong>1 part decoction to 3 parts milk</strong> for a strong cup, or{" "}
        <strong>1 to 4</strong> for a milder one. Every household has its own number. Yours will settle in a week.
      </p>
      <p>
        Now the show. Pour the coffee from the tumbler into the dabara and back again, from a height, five or six
        times, until a light froth stands on top. It mixes the sugar, cools the coffee to drinking temperature, and
        makes the whole kitchen smell like a Sunday morning. Serve it in the tumbler, sitting in the dabara.
      </p>

      <h2>When it goes wrong, and why</h2>
      <ul>
        <li>
          <strong>Weak, pale coffee that dripped in five minutes:</strong> the grind is too coarse, or the disc wasn't
          sitting on the powder. Use a slightly finer powder or a spoon more of it.
        </li>
        <li>
          <strong>Still dripping after half an hour, harsh and bitter:</strong> the powder is too fine or was packed too
          hard. Press more gently next time.
        </li>
        <li>
          <strong>Burnt taste:</strong> the water was at a rolling boil when you poured. Let it rest off the heat for a
          few seconds first.
        </li>
        <li>
          <strong>Flat, stale flavour:</strong> old powder. Keep it in an airtight container away from heat and light,
          and buy smaller packs more often.
        </li>
        <li>
          <strong>Leftover decoction:</strong> keep it covered in the fridge and use it within a day. Day-old decoction
          is fine; three-day-old decoction is a cry for help.
        </li>
      </ul>

      <h2>The real secret is the wait</h2>
      <p>
        Filter coffee is the original slow coffee. Long before anyone in India owned a gooseneck kettle or said the
        word "bloom", every amma and paati already knew that the good stuff takes a minute and you leave it alone while
        it happens. The fifteen minutes is not a bug. It's the recipe.
      </p>
      <p>
        That's the joke on our{" "}
        <Link to="/product/$slug" params={{ slug: "slow-pour" }}>
          Slow Pour
        </Link>{" "}
        design: a kettle, a dripper and a carafe in one patient line drawing, with "Good coffee takes a minute"
        underneath. It's ₹449 on a mug, which is exactly where your morning tumbler's understudy should live, or ₹799 on
        a tee. And if your filter coffee habit has reached three cups by noon, the{" "}
        <Link to="/product/$slug" params={{ slug: "caffeine-reset" }}>
          Caffeine Reset
        </Link>{" "}
        design is for the week you promise to cut back. Everything is printed to order in India.
      </p>
      <p className="text-sm text-muted-foreground">
        Method notes checked on 29 November 2026 against published guides from Indian coffee brands and the FSSAI's
        2021 advisory on coffee-chicory mixtures. Quantities are home starting points; adjust to your filter's size.
      </p>
    </>
  );
}
