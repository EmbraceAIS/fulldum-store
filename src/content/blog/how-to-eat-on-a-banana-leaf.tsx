import { Link } from "@tanstack/react-router";

export const faq = [
  {
    q: "Which way should the banana leaf face?",
    a: "Lay it with the narrow tip pointing to your left and the wide end to your right. Tamil Nadu Tourism and Onmanorama both describe this as the traditional placement, and servers use it to know where each dish goes.",
  },
  {
    q: "Which way do you fold a banana leaf after eating?",
    a: "It depends on where you are. At happy occasions in Tamil Nadu, such as weddings, you fold the top half towards you to say you enjoyed the meal and hope to come back; at funerals you fold it away. In Kerala many people fold away from themselves, and customs differ by family. When in doubt, watch your host.",
  },
  {
    q: "Is it okay to eat a banana leaf meal with your left hand?",
    a: "The tradition is to eat with the right hand, without cutlery. Onmanorama's sadya guide says a left-handed guest can use their dominant hand; the host mostly wants you to enjoy the meal.",
  },
  {
    q: "Do you have to finish everything on the leaf?",
    a: "Nobody will make you, but leaving the leaf mostly clean is the easiest way to thank the cook. Say no to a refill before it lands rather than leaving it behind.",
  },
];

export function Body() {
  return (
    <>
      <p>
        Every desi has a version of this memory. A wedding hall, rows of long tables, a fresh green
        leaf in front of you and a team of uncles with steel buckets moving faster than you can say
        "konjam, konjam". Ten minutes later the leaf is full, you have a fistful of rice and no idea
        what to eat first. And somewhere, an aunty is watching how you fold that leaf at the end.
      </p>
      <p>
        Eating on a banana leaf looks simple. It isn't hard, but it does have rules. Here's the
        short guide we wish someone had handed us before our first <em>kalyana saapadu</em> or Onam
        sadya.
      </p>

      <h2>Step 1: Get the leaf the right way round</h2>
      <p>
        The narrow tip of the leaf goes to your <strong>left</strong>, the wide end to your{" "}
        <strong>right</strong>.{" "}
        <a
          href="https://www.tamilnadutourism.com/attractions/traditions/banana-leaves"
          target="_blank"
          rel="noopener"
        >
          Tamil Nadu Tourism
        </a>{" "}
        describes exactly this placement for a half leaf, and Onmanorama's sadya guides say the same
        for Kerala. It isn't just tradition for the sake of it. The servers work across the leaf in
        a fixed pattern, so the small things land at the tip on your left and the main curries and
        rice land in the wider part closer to you. Turn the leaf the wrong way and the whole
        assembly line gets confused.
      </p>

      <h2>Step 2: Know the map before the buckets arrive</h2>
      <p>
        Layouts change from home to home and region to region, but the broad pattern is the same.
        For a Kerala sadya,{" "}
        <a
          href="https://www.onmanorama.com/food/features/2026/08/20/sadya-dish-order-explained.html"
          target="_blank"
          rel="noopener"
        >
          Onmanorama
        </a>{" "}
        lists the usual order at the far left: banana, salt, banana chips, sharkara varatti and
        pappadam. Pickles and the vegetable dishes, from inji curry and pachadi to thoran and avial,
        go along the upper half. The lower half, closest to you, stays open for rice.
      </p>
      <p>
        A Tamil wedding meal has its own cast of characters, but the logic holds: small sides up top
        and to the left, rice and gravies in front of you.
      </p>
      <p>
        One rule that trips up first-timers:{" "}
        <strong>the order things are served isn't the order you eat them.</strong> Inji curry is
        placed on the leaf early but is traditionally eaten towards the end. Nothing is going
        anywhere. Don't panic and start on everything at once.
      </p>

      <h2>Step 3: Eat in rounds, with your right hand</h2>
      <p>
        Banana leaf meals are eaten with the right hand, fingertips doing the mixing. A Kerala sadya
        usually moves in rounds:
      </p>
      <ol>
        <li>
          <strong>Rice with parippu and ghee.</strong> The first round. Mix a small portion at a
          time, not the whole mound.
        </li>
        <li>
          <strong>Sambar.</strong> Next round of rice, eaten with the vegetables on the leaf.
        </li>
        <li>
          <strong>Kaalan or rasam.</strong> Lighter, tangier rounds that follow, depending on the
          menu.
        </li>
        <li>
          <strong>Payasam.</strong> Poured right onto the leaf. Many people crush pappadam and
          banana into it, which sounds wrong until you try it.
        </li>
      </ol>
      <p>
        Tamil Nadu meals have their own sequence, usually ending with rasam and then curd rice.
        Either way, the idea is the same: small amounts, one combination at a time, and let the
        servers bring the next round.
      </p>

      <h2>Step 4: Say no before it lands</h2>
      <p>
        This is the real skill. The servers at a good wedding are relentless, and that's the
        hospitality. If you don't want more, cover that part of the leaf with your hand or make the
        "no-no" gesture <em>before</em> the ladle tips. Once it's on your leaf, it's your
        responsibility.
      </p>
      <p>
        That responsibility matters more than it sounds. UNEP's{" "}
        <a
          href="https://www.unep.org/news-and-stories/press-release/world-squanders-over-1-billion-meals-day-un-report"
          target="_blank"
          rel="noopener"
        >
          Food Waste Index Report 2024
        </a>{" "}
        estimates Indian households waste about 55 kg of food per person per year, roughly 78
        million tonnes in total. UNEP rates the India figure "medium confidence", because it comes
        from a handful of local studies. Either way, every "just a little more" adds up. Amma had a
        point.
      </p>

      <h2>Step 5: The fold (and why everyone argues about it)</h2>
      <p>This is the part that starts family debates, so here's what the sources actually say.</p>
      <ul>
        <li>
          <strong>Tamil Nadu, happy occasions:</strong> fold the top half of the leaf down{" "}
          <strong>towards you</strong>. Tamil Nadu Tourism explains this means you were satisfied
          with the food and the respect you got, and that you'll come to more functions like this
          one. It's the default at weddings, temple festivals and naming ceremonies.
        </li>
        <li>
          <strong>Tamil Nadu, sad occasions:</strong> at a funeral or death anniversary meal, fold
          it <strong>away</strong> from you. The meaning is that you don't wish for more occasions
          like it.
        </li>
        <li>
          <strong>Kerala:</strong>{" "}
          <a
            href="https://www.onmanorama.com/food/features/2024/09/16/which-way-to-fold-banana-leaves-after-finishing-ameal-or-sadya.html"
            target="_blank"
            rel="noopener"
          >
            Onmanorama
          </a>{" "}
          notes that many Keralites fold <strong>away</strong> from themselves to show satisfaction,
          partly for a practical reason: leftover payasam and curry stay away from your clothes.
          Others in Kerala fold towards themselves, and it can differ between home meals and public
          sadyas.
        </li>
      </ul>
      <p>
        So the honest answer is: it depends on where you are, and whose family is watching. When in
        doubt, look at the elders at your table and copy them. Nobody has ever been thrown out of a
        wedding for folding the wrong way, but you might hear about it at the next one.
      </p>
      <p>
        Then wash your hands, pick up a paan or a banana on your way out, and thank the hosts. If
        you're feeling the after-lunch slowness, that's not just you. Here's{" "}
        <Link to="/blog/$slug" params={{ slug: "why-biryani-makes-you-sleepy" }}>
          why a big meal makes you sleepy
        </Link>
        .
      </p>

      <h2>The only score that matters</h2>
      <p>
        Whatever direction you fold it, a leaf you've cleared properly is the quietest compliment
        you can pay a cook. That's the idea behind our{" "}
        <Link to="/product/$slug" params={{ slug: "ammas-plate" }}>
          Amma's Plate — 100% Cleared
        </Link>{" "}
        design. You finished it. She noticed. It's ₹799 on a tee and ₹449 on a mug, printed to order
        in India with shipping included. And if the meal was biryani, read up on{" "}
        <Link to="/blog/$slug" params={{ slug: "what-does-dum-mean-in-dum-biryani" }}>
          what "dum" really means
        </Link>{" "}
        before your next one.
      </p>
      <p className="text-sm text-muted-foreground">
        Notes checked on 5 December 2026 against Tamil Nadu Tourism's "Banana Leaves" tradition
        page, Onmanorama's "Sadya 101" (August 2026) and "Inwards or outwards? How to fold a banana
        leaf after Onam sadya" (September 2024), and the UNEP Food Waste Index Report 2024. Customs
        vary by region, community and family; when in doubt, follow your host.
      </p>
    </>
  );
}
