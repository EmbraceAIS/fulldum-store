import { Link } from "@tanstack/react-router";

export const faq = [
  {
    q: "Is service charge compulsory on a restaurant bill in India?",
    a: "No. Under the Central Consumer Protection Authority's July 2022 guidelines, hotels and restaurants cannot add a service charge automatically or by default, cannot collect it under another name, and cannot deny entry or service to someone who refuses to pay it. In March 2025 the Delhi High Court upheld these guidelines. If it is added anyway, ask for it to be removed; if the restaurant refuses, you can complain to the National Consumer Helpline on 1915.",
  },
  {
    q: "How much GST is charged on restaurant bills?",
    a: "Most standalone restaurants charge 5% GST. Restaurants inside hotels where any room tariff is above ₹7,500 a day charge 18%. GST is a tax; service charge is not.",
  },
  {
    q: "Why does a December night out cost so much more than planned?",
    a: "The plan usually counts only the food. The final bill also has GST, sometimes a service charge, drinks or dessert ordered 'just this once', a cover charge if you move on to a club, and cabs both ways, which can cost more at peak times. Each add-on looks small, but together they can double or triple the number you had in mind.",
  },
  {
    q: "How do I split the bill without awkwardness?",
    a: "Agree before ordering whether it is an equal split or pay-for-what-you-ordered, and decide who pays the full bill first. One person paying and collecting by UPI is usually faster than four people arguing over the card machine.",
  },
];

export function Body() {
  return (
    <>
      <p>
        It starts innocently. Someone from college, now living in another city, posts in the group: "I'm in town till
        Sunday. Let's just catch up?" Everyone reacts with a heart. Someone books a table. You tell yourself it's dinner.
        Maybe one drink. You'll be home by eleven.
      </p>
      <p>
        Then the bill arrives, the cab app shows a surge, and somebody says "let's go to one more place." By the time you
        reach home, the "just catch up" has quietly cost about three times what you planned. Nobody did anything wild.
        December just has a way of adding line items.
      </p>

      <h2>The plan vs the bill: an illustrative night</h2>
      <p>
        Here's one made-up but very believable evening for four friends in a metro. <strong>All amounts below are
        illustrative</strong>, not survey data or average prices. Your city, your friends and your appetite will give
        different numbers.
      </p>
      <p>
        <strong>The plan:</strong> dinner at a nice place, about ₹1,200 a head. Four people, ₹4,800.
      </p>
      <ul>
        <li>Starters, mains, desserts, mocktails: <strong>₹6,200</strong></li>
        <li>GST at 5% on the food bill: <strong>₹310</strong></li>
        <li>Service charge at 10% (added by default; voluntary): <strong>₹620</strong></li>
        <li>Two rounds of drinks "for old times' sake": <strong>₹1,200</strong></li>
        <li>Cabs to the restaurant, two cars: <strong>₹700</strong></li>
        <li>"One more place": cover charge for four people: <strong>₹4,000</strong></li>
        <li>Cabs home after midnight, surge pricing: <strong>₹1,500</strong></li>
        <li><strong>Total for four: ₹14,530</strong></li>
        <li><strong>Per person: ₹3,633</strong></li>
      </ul>
      <p>
        That's about <strong>3 times</strong> the ₹1,200 you pictured (₹3,633 vs ₹1,200), and nobody ordered anything
        outrageous.
      </p>

      <h2>GST vs service charge: they are not the same thing</h2>
      <p>
        This is the part of the bill most people skim. <strong>GST</strong> is a tax. Most standalone restaurants charge
        5% GST; restaurants inside hotels where any room is priced above ₹7,500 a day charge 18%. You pay it.
      </p>
      <p>
        <strong>Service charge</strong> is not a tax. It's an extra amount the restaurant adds. Under the Central
        Consumer Protection Authority's guidelines of July 2022, hotels and restaurants cannot add it automatically or by
        default, cannot collect it under another name, and cannot refuse entry or service if you don't pay it. The
        guidelines also say service charge should not be added and GST charged on the total. In March 2025, the Delhi
        High Court upheld the guidelines, noting that tipping is voluntary.
      </p>
      <p>
        So it's fine to politely ask for the service charge to be removed, and fine to leave a tip if the service was
        good. If a restaurant refuses to remove it, you can complain to the National Consumer Helpline on{" "}
        <strong>1915</strong>. In our example, removing the ₹620 service charge saves each friend ₹155. Small, but it's
        your call, not the printer's.
      </p>

      <h2>Cover charges and the "one more place"</h2>
      <p>
        December nights rarely end at dinner. Someone suggests a lounge or club, and the cover charge appears: often an
        entry fee that may or may not be redeemable against food and drinks inside. Rules differ by venue, so ask at the
        door what's included and whether it's per person. In the example, ₹1,000 a head of cover is more than a third of
        the whole night.
      </p>

      <h2>The surge ride home</h2>
      <p>
        Cab prices move with demand, and late on a December weekend night, demand is high and drivers are few. The ride
        that cost ₹350 on the way can cost a lot more on the way back. It's worth checking the fare before you leave,
        walking to a main road, or splitting one cab instead of booking two.
      </p>

      <h2>The split-bill awkwardness</h2>
      <p>
        Then comes the moment everyone studies the ceiling. One friend had only soup. Another ordered the seafood platter
        "for sharing" and shared it mostly with himself. Someone's cousin joined halfway. Do you split equally?
      </p>
      <p>
        There's no law here, only friendship. The easiest fix is to decide <em>before</em> ordering: equal split, or
        each pays for their own. And if you're the one who invited everyone and ordered generously, offer to cover a
        little more. It's cheaper than a weird silence in the group chat.
      </p>

      <h2>How to keep a catch-up close to plan</h2>
      <ol>
        <li>
          <strong>Set a number before you leave.</strong> Decide what tonight is worth to you, and keep it in mind when
          the "should we order one more?" question comes.
        </li>
        <li>
          <strong>Read the bill.</strong> Check for a service charge, and check that GST is 5% or 18% as expected.
        </li>
        <li>
          <strong>Ask about the cover charge</strong> before you enter the second venue, including whether it's
          redeemable.
        </li>
        <li>
          <strong>Plan the ride home</strong> before midnight: check fares, share a cab, or leave before the peak.
        </li>
        <li>
          <strong>Settle the split early</strong> and pay by UPI so nobody is chasing anyone on Monday.
        </li>
        <li>
          <strong>Pick one splurge.</strong> A great dinner or a club night, not both, keeps the damage close to plan.
        </li>
      </ol>

      <h2>The FullDum takeaway</h2>
      <p>
        Catch-ups are worth it. Old friends, bad jokes, the waiter asking "anything else?" four times. Just go in knowing
        what the night really costs. And if the bill makes you wince, at least wear the joke: our{" "}
        <Link to="/product/$slug" params={{ slug: "emi-pe-rave" }}>EMI Pe Rave tee</Link> says it best, paisa gaya, vibe
        aayi.
      </p>
      <p>
        Service charge rules are from the CCPA guidelines of July 2022 and the Delhi High Court ruling of March 2025;
        restaurant GST rates are the 5% / 18% structure in force since 22 September 2025. Checked 19 December 2026. All
        prices in the example are illustrative.
      </p>
    </>
  );
}
