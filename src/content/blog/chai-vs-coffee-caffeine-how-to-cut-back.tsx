import { Link } from "@tanstack/react-router";

export const faq = [
  {
    q: "Which has more caffeine, chai or filter coffee?",
    a: "Coffee, usually by about double. USDA FoodData Central lists brewed coffee at 40 mg of caffeine per 100 g and brewed black tea at 20 mg per 100 g. EFSA puts a 200 ml cup of filter coffee at about 90 mg and a 220 ml cup of black tea at about 50 mg. Strong, long-boiled chai and a thick decoction can both land higher.",
  },
  {
    q: "How much caffeine a day is safe?",
    a: "For most healthy adults, both the US FDA and the European Food Safety Authority say up to 400 mg a day is not generally associated with harm. EFSA advises up to 200 mg a day during pregnancy and breastfeeding. People vary a lot, so talk to your doctor if you have a heart condition, anxiety, or take medication.",
  },
  {
    q: "How long does a caffeine withdrawal headache last?",
    a: "In the research reviewed by Juliano and Griffiths (2004), symptoms usually start 12 to 24 hours after you stop, peak at 20 to 51 hours and last 2 to 9 days. Headache showed up in about half of people in experimental studies.",
  },
  {
    q: "What is the best way to cut down on caffeine?",
    a: "Go gradually. A medical review (StatPearls) suggests cutting intake by 25% to 50% every few days rather than stopping all at once, for example by making each cup smaller or mixing in decaf, and moving the last cup earlier in the day.",
  },
];

export function Body() {
  return (
    <>
      <p>
        Office chai at 11. Filter coffee at home at 7, and again at 4 because "it's that kind of
        day". A cutting chai at the tapri after work because someone said "chal, ek chai". Most of
        us have no idea how much caffeine that adds up to. We just know that the one day we skip it,
        the head starts hurting by lunch and everybody around us becomes slightly irritating.
      </p>
      <p>
        So here's the honest, sourced version: how much caffeine is in your chai versus your filter
        coffee, how much is too much, and how to cut back without spending three days as a
        crankier version of yourself.
      </p>

      <h2>Chai vs filter coffee: the numbers</h2>
      <p>
        There's no single number for "a cup of chai", because every home makes it differently. But
        the reference figures are clear about one thing: <strong>coffee has roughly twice the
        caffeine of tea, cup for cup.</strong>
      </p>
      <ul>
        <li>
          <strong>Brewed coffee:</strong> 40 mg of caffeine per 100 g, according to{" "}
          <a href="https://fdc.nal.usda.gov/food-details/171890/nutrients" target="_blank" rel="noopener">
            USDA FoodData Central
          </a>
          . The European Food Safety Authority (EFSA) puts a 200 ml cup of filter coffee at about{" "}
          <strong>90 mg</strong>.
        </li>
        <li>
          <strong>Brewed black tea:</strong> 20 mg per 100 g (USDA). EFSA's figure for a 220 ml cup
          of black tea is about <strong>50 mg</strong>.
        </li>
        <li>
          <strong>Decaf coffee</strong> isn't zero: the{" "}
          <a
            href="https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much"
            target="_blank"
            rel="noopener"
          >
            US FDA
          </a>{" "}
          says 2 to 15 mg in an 8-ounce cup.
        </li>
      </ul>
      <p>
        Now the desi twist. Indian chai is boiled, often with more leaf than a Western cup of tea,
        sometimes twice. South Indian filter coffee is a strong decoction cut with milk, and how
        strong depends on how much powder Amma packs into the filter and how much chicory is in the
        blend. Chicory has no caffeine, so a 70:30 or 80:20 coffee-chicory mix has a little less
        than pure coffee. Milk doesn't remove caffeine; it just takes up space in the tumbler.
      </p>
      <p>
        The practical rule: <strong>a small cup is a small dose.</strong> A 100 ml cutting chai or
        a short tumbler of filter coffee sits well below a big café mug. Size matters more than
        which drink you pick.
      </p>

      <h2>How much is too much?</h2>
      <p>
        For most healthy adults, both the FDA and EFSA say up to <strong>400 mg a day</strong> isn't
        generally linked to harm. EFSA also says single doses up to 200 mg are fine for most adults,
        and advises staying under <strong>200 mg a day</strong> during pregnancy and breastfeeding.
      </p>
      <p>
        In real cups, using the EFSA figures, 400 mg is roughly four 200 ml cups of filter coffee,
        or eight cups of black tea. Most chai drinkers never get near that. Many filter coffee and
        "one more Americano" people do, especially once you add a cola or an energy drink at the
        end of a long day.
      </p>
      <p>
        The FDA lists the signs you've overdone it: a racing heart, palpitations, jitters, anxiety,
        trouble sleeping, an upset stomach and, ironically, headaches. People differ a lot in how
        fast they clear caffeine, so your limit may be lower than your colleague's.
      </p>

      <h2>Why skipping your cup hurts</h2>
      <p>
        That 1 pm headache on a no-coffee day is real. A{" "}
        <a href="https://pubmed.ncbi.nlm.nih.gov/15448977/" target="_blank" rel="noopener">
          2004 review by Juliano and Griffiths
        </a>{" "}
        looked at 66 studies and confirmed caffeine withdrawal as a proper syndrome: headache,
        tiredness, low energy, drowsiness, low mood, irritability, poor concentration and feeling
        "foggy". In the experiments, about <strong>half of people got a headache</strong>.
      </p>
      <p>
        The timeline is predictable: symptoms start <strong>12 to 24 hours</strong> after your last
        cup, peak at <strong>20 to 51 hours</strong> and fade within <strong>2 to 9 days</strong>.
        Even people on as little as 100 mg a day, about one cup of coffee, can get them. The same
        review suggests part of the "ahh" from your morning cup is simply your body getting
        relief from the overnight withdrawal.
      </p>

      <h2>How to cut back without the drama</h2>
      <p>
        The research is boringly consistent: <strong>go slow.</strong> The{" "}
        <a href="https://www.ncbi.nlm.nih.gov/books/NBK430790/" target="_blank" rel="noopener">
          StatPearls review on caffeine withdrawal
        </a>{" "}
        recommends cutting intake by 25% to 50% every few days instead of stopping cold. In desi
        terms:
      </p>
      <ol>
        <li>
          <strong>Shrink the tumbler before you drop the cup.</strong> Keep the ritual, halve the
          size. A cutting chai instead of a full glass is already a 50% cut.
        </li>
        <li>
          <strong>Make the decoction lighter.</strong> A little less powder in the filter, or a
          blend with more chicory. For chai, less leaf and a shorter boil.
        </li>
        <li>
          <strong>Mix in decaf.</strong> Johns Hopkins researcher Roland Griffiths suggests slowly
          changing the ratio of regular to decaf until you're on mostly decaf.
        </li>
        <li>
          <strong>Move the last cup earlier.</strong> If sleep is the problem, the 4 pm coffee is
          the one to drop first.
        </li>
        <li>
          <strong>Expect a couple of slow days.</strong> Drink water, sleep on time, and warn the
          family group. If the headache is bad, StatPearls notes that a small dose of caffeine
          relieves it, which is why tapering beats quitting overnight.
        </li>
      </ol>
      <p>
        If you love the ritual more than the buzz, you're in good company. Our{" "}
        <Link to="/blog/$slug" params={{ slug: "how-to-make-filter-coffee-at-home" }}>
          filter coffee guide
        </Link>{" "}
        is all about the slow drip, and a weaker, smaller tumbler made slowly still feels like a
        proper break.
      </p>

      <h2>For the week you're cutting back</h2>
      <p>
        Day two of a caffeine cut is when you snap at a colleague for asking "how are you?". That's
        the exact mood behind our{" "}
        <Link to="/product/$slug" params={{ slug: "caffeine-reset" }}>
          Caffeine Reset — Please Speak Slowly
        </Link>{" "}
        design: an empty cup, thinning steam and a reset arrow. It's ₹799 on a tee and ₹449 on a
        mug (fill it with decaf, we won't tell), printed to order in India with shipping included.
      </p>
      <p className="text-sm text-muted-foreground">
        Notes checked on 7 December 2026 against USDA FoodData Central (brewed coffee, 171890;
        brewed black tea, 173227), the US FDA's "Spilling the Beans: How Much Caffeine Is Too
        Much?", EFSA's 2015 scientific opinion on caffeine safety, Juliano &amp; Griffiths,
        Psychopharmacology (2004), and StatPearls "Caffeine Withdrawal" (updated December 2025).
        Caffeine in home-made chai and filter coffee varies a lot with strength and cup size. This
        is general information, not medical advice.
      </p>
    </>
  );
}
