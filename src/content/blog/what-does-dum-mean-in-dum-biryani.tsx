import { Link } from "@tanstack/react-router";

export const faq = [
  {
    q: "What does 'dum' mean in dum biryani?",
    a: "Dum comes from Persian and refers to cooking in trapped steam over a slow fire; it is often translated as 'breath'. In dum biryani, the layered rice and meat are sealed in a heavy pot and finished on a very low flame, so they cook in their own steam and aroma.",
  },
  {
    q: "What is dum pukht?",
    a: "Dum pukht is the slow, sealed-pot cooking style behind dum biryani. 'Pukht' means cooking. Food goes into a heavy-bottomed pot, usually a handi, the lid is sealed with dough, and it cooks over a low flame. The style is linked to the royal kitchens of Awadh, around Lucknow.",
  },
  {
    q: "Why do you seal a biryani pot with dough?",
    a: "The dough rope or dough lid closes the gap between the pot and the lid, so steam and aroma can't escape. The rice finishes in that trapped steam instead of drying out. A heavy lid weighed down, or a layer of foil under the lid, does a similar job at home.",
  },
  {
    q: "How long do you keep biryani on dum?",
    a: "Home recipes commonly use about 20 to 25 minutes on the lowest flame, often with a hot tawa under the pot, then around 10 minutes of rest before opening. Bigger pots and raw-meat (kachchi) biryani need longer, so follow your recipe.",
  },
];

export function Body() {
  return (
    <>
      <p>
        Every family biryani has a moment when the pot goes quiet. The layers are in, the lid is on, someone has pressed
        a rope of atta dough around the rim, and the flame is turned down so low it barely exists. Then the instruction
        goes out to the whole house: <em>nobody opens the lid.</em>
      </p>
      <p>
        And every family has one person who opens the lid. Just a little. Just to check. That person is why this post
        exists. Here's what "dum" actually means, why the sealed pot matters, and what you lose when you peek.
      </p>

      <h2>What "dum" means</h2>
      <p>
        The word comes from Persian. In cooking, <strong>dum</strong> means food kept on a slow fire in its own trapped
        steam; it's usually translated as "breath", and you'll often read that the food is left to "breathe". Its full
        name is <strong>dum pukht</strong>, where pukht means "cooking". Put together:{" "}
        <a href="https://guide.michelin.com/en/article/dining-in/kitchen-language-what-is-dum-pukht" target="_blank" rel="noopener">
          slow cooking in a sealed pot
        </a>
        .
      </p>
      <p>
        That's all dum biryani is. Not a special masala, not a brand of rice. It's a <strong>method</strong>: the
        biryani is layered, sealed, and finished over very gentle heat, so the rice and meat cook in the steam and
        aroma that can't escape.
      </p>

      <h2>Where it comes from: Awadh, and a famous story</h2>
      <p>
        Dum pukht is tied to the royal kitchens of <strong>Awadh</strong>, the region around Lucknow. The best-known
        story, retold in Indian food histories, goes back to Nawab Asaf-ud-Daulah in the late 1700s. During a famine he
        is said to have started a food-for-work project to build the Bara Imambara, and huge sealed cauldrons of rice,
        meat and spices were kept cooking day and night to feed the workers. One day the smell reached the Nawab, and
        the royal kitchen was told to make the dish too.
      </p>
      <p>
        It's a legend, and food historians note other possible roots for the technique. But it explains why "dum" still
        signals slow, patient, special-occasion cooking, from Lucknow to Hyderabad to every wedding kitchen in between.
      </p>

      <h2>How dum works, in plain kitchen terms</h2>
      <ul>
        <li>
          <strong>A heavy pot.</strong> Traditionally a handi, a heavy-bottomed brass or clay pot. Thick metal spreads
          the heat so the bottom layer doesn't scorch before the top layer is done.
        </li>
        <li>
          <strong>A seal.</strong> A rope of soft wheat dough is pressed around the rim and the lid set on top. In some
          kitchens the dough covers the pot like a lid; once baked, that bread soaks up the biryani's flavour and is
          eaten with it.
        </li>
        <li>
          <strong>Very low heat.</strong> At home, a common trick is to heat a flat tawa and set the biryani pot on it,
          so the flame never touches the pot directly.
        </li>
        <li>
          <strong>Time, then rest.</strong> Typical home recipes, like{" "}
          <a href="https://www.sailusfood.com/hyderabadi-chicken-dum-biryani" target="_blank" rel="noopener">
            this Hyderabadi chicken dum biryani
          </a>
          , keep it on the tawa for about 20 to 25 minutes on the lowest flame, then let it rest off the heat before
          opening. Bigger pots and raw-meat (kachchi) biryanis take longer.
        </li>
      </ul>

      <h2>Why you really shouldn't open the lid</h2>
      <p>
        This isn't just elders being dramatic. Opening the lid during dum does three things, all bad:
      </p>
      <ol>
        <li>
          <strong>The steam leaves.</strong> The whole point of dum is cooking in trapped steam. Lift the lid and the
          moisture the top layer of rice needs goes up into the kitchen air instead.
        </li>
        <li>
          <strong>The seal breaks.</strong> Once the dough rope is cracked, you can't press it back perfectly. The rest
          of the dum happens in a leaky pot.
        </li>
        <li>
          <strong>The aroma escapes.</strong> That moment when the seal is broken at the table and the whole room smells
          of saffron and ghee? You just spent it alone, standing at the stove, holding a spoon.
        </li>
      </ol>
      <p>
        If you genuinely need to check (new recipe, new pot, nervous first attempt), do it once, at the end, quickly.
        Or trust the recipe and the clock, which is the whole idea.
      </p>

      <h2>"Dum" outside the kitchen</h2>
      <p>
        In everyday Hindi and Urdu, <em>dum</em> also means breath, stamina and nerve. "Dum hai?" is a challenge. "Dum
        laga ke" means put your whole strength into it. Somehow, the kitchen meaning is the opposite: the strength is in
        doing nothing. You've done the hard part, the marinade, the layering, the frying of onions. Now the dum does the
        work, and your only job is to leave it alone.
      </p>

      <h2>The lid stays on</h2>
      <p>
        That's the joke on our{" "}
        <Link to="/product/$slug" params={{ slug: "on-dum" }}>
          On Dum
        </Link>{" "}
        design: a sealed handi, one patient line, and a four-word rule every biryani house already knows. It's ₹799 on
        a tee and ₹449 on a mug, printed to order in India. Wear it to the next family lunch and the lid-lifter will get
        the message. And for the hour after the pot is finally opened, there's{" "}
        <Link to="/product/$slug" params={{ slug: "biryani-coma" }}>
          Biryani Coma
        </Link>
        , because we've already explained{" "}
        <Link to="/blog/$slug" params={{ slug: "why-biryani-makes-you-sleepy" }}>
          why that nap happens
        </Link>
        .
      </p>
      <p className="text-sm text-muted-foreground">
        Notes checked on 1 December 2026 against the Michelin Guide's "Kitchen Language: What Is Dum Pukht?", published
        Indian food histories of Awadhi cooking, and home dum biryani recipes. Times are starting points; follow your
        own recipe and pot.
      </p>
    </>
  );
}
