import { Link } from "@tanstack/react-router";

export const faq = [
  {
    q: "What is gahwa?",
    a: "Gahwa (also written qahwa) is Arabic coffee: lightly or medium roasted beans, ground and boiled in a pot called a dallah, usually flavoured with cardamom and sometimes saffron or cloves. It is served in small handleless cups called finjan, usually with dates.",
  },
  {
    q: "How do you say no to more Arabic coffee?",
    a: "Gently shake the empty cup from side to side before handing it back. That signals you've had enough. If you hand it back still, the host will keep refilling it.",
  },
  {
    q: "How many cups of gahwa should you drink?",
    a: "Common practice is at least one cup and usually no more than three. Each cup is only filled about a quarter full, so three cups is still a small amount of coffee.",
  },
  {
    q: "Why is the gahwa cup only filled a little?",
    a: "Filling the finjan only about a quarter full is part of the etiquette. It keeps the coffee hot and lets the host keep refilling, which is the hospitality. Qatar Tourism notes that filling a guest's cup to the top is considered an insult.",
  },
  {
    q: "Is Arabic coffee on the UNESCO heritage list?",
    a: "Yes. 'Arabic coffee, a symbol of generosity' was inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity in 2015, nominated by the UAE, Saudi Arabia, Oman and Qatar. Jordan joined the listing in 2024.",
  },
];

export function Body() {
  return (
    <>
      <p>
        Your first week in a Gulf office, someone walks in with a tall brass pot with a long beak of a spout, pours a
        splash of something pale gold into a cup the size of an egg, and holds it out to you. It smells of cardamom. It
        is not chai. It is definitely not filter coffee. And everyone else in the room seems to know a set of rules you
        were never told.
      </p>
      <p>
        That's <strong>gahwa</strong>, Arabic coffee. If you've grown up on a steel tumbler of milky filter coffee or a
        cutting chai at the corner stall, it's a whole different idea of what coffee is for. Here's a desi's guide to
        what's in the cup, and the etiquette, so you never have to watch your cup get refilled six times because you
        didn't know how to say "bas".
      </p>

      <h2>What is gahwa, exactly?</h2>
      <p>
        <em>Gahwa</em> is the Emirati spelling of <em>qahwa</em>, the Arabic word for coffee. It's made very differently
        from the dark, chicory-blended coffee of South India. According to the{" "}
        <a href="https://dct.gov.ae/en/media.centre/news/ghawa.the.essence.of.hospitality.and.respect..aspx" target="_blank" rel="noopener">
          Department of Culture and Tourism, Abu Dhabi
        </a>
        , the beans are sorted, washed, dried and roasted until they turn a light or medium-dark colour, ground with a
        mortar and pestle, and boiled in a coffee pot.
      </p>
      <p>
        Then come the flavours: <strong>cardamom</strong> most of all, with saffron or cloves in some homes. Interestingly,
        DCT Abu Dhabi notes these were added over time; gahwa was originally served plain and strong. A lightly roasted,
        saffron-heavy brew comes out a pale gold, which is why the first cup often surprises people expecting something
        black.
      </p>
      <p>No milk. No sugar. The sweetness comes from what's served alongside it.</p>

      <h2>The kit: dallah, finjan and a plate of dates</h2>
      <ul>
        <li>
          <strong>Dallah.</strong> The coffee pot with the long, curved spout, a shape you'll spot on monuments and
          souvenirs across the Gulf. Traditional kitchens use more than one: Abu Dhabi Culture describes{" "}
          <a href="https://abudhabiculture.ae/en/cultural-resources/publications/gahwa-arabic-coffee" target="_blank" rel="noopener">
            three sizes of dallah
          </a>
          , a large one for boiling the coffee and cardamom, a medium one for filtering, and a small one to serve from.
        </li>
        <li>
          <strong>Finjan.</strong> The small cup with no handle. You'll also hear it called finjal or finjaan.
        </li>
        <li>
          <strong>Dates.</strong> The traditional companion. Gahwa is bitter and strong; a date between cups is the
          balance, the same way a Marie biscuit belongs next to a chai.
        </li>
      </ul>

      <h2>The etiquette, in six rules</h2>
      <p>
        Serving gahwa is a ceremony of hospitality, and the rules are old. These come from the{" "}
        <a href="https://ich.unesco.org/en/RL/arabic-coffee-a-symbol-of-generosity-01074" target="_blank" rel="noopener">
          UNESCO listing
        </a>
        , Abu Dhabi Culture and{" "}
        <a href="https://www.qatartourism.com/en/news-and-media/press-releases/qntc-reveals-10-surprising-facts-about-arabic-coffee" target="_blank" rel="noopener">
          Qatar Tourism
        </a>
        :
      </p>
      <ol>
        <li>
          <strong>Elders and guests first.</strong> The oldest or most important person in the room is served first.
          Very familiar to anyone raised in an Indian joint family.
        </li>
        <li>
          <strong>Right hand only.</strong> Take the cup with your right hand and give it back with your right hand.
        </li>
        <li>
          <strong>A quarter cup at a time.</strong> The finjan is only filled about a quarter full, then refilled. Don't
          read a small pour as stinginess. Qatar Tourism notes that filling a guest's cup to the top is considered an
          insult.
        </li>
        <li>
          <strong>Don't refuse the first cup.</strong> Qatar Tourism says turning down a cup offered by a Qatari host is
          seen as impolite. Take at least one, even if it's a small sip.
        </li>
        <li>
          <strong>One to three cups.</strong> Common practice is at least one cup and not more than three.
        </li>
        <li>
          <strong>Shake to say "enough".</strong> This is the big one. When you're done, gently shake the empty cup from
          side to side before handing it back. Hand it back still, and it comes back full. The server isn't being
          pushy; you just haven't said no in the language of the room.
        </li>
      </ol>

      <h2>Gahwa vs filter coffee: two kinds of patience</h2>
      <p>
        We've written about{" "}
        <Link to="/blog/$slug" params={{ slug: "how-to-make-filter-coffee-at-home" }}>
          South Indian filter coffee
        </Link>{" "}
        and why you can't rush the drip. Gahwa is patient in a different way. Filter coffee is about the wait before
        the cup: the slow decoction, the frothing pour between dabarah and tumbler. Gahwa is about the time{" "}
        <em>around</em> the cup: a small pour, a date, a conversation, another small pour.
      </p>
      <ul>
        <li><strong>Roast:</strong> filter coffee is dark and often blended with chicory; gahwa is light to medium.</li>
        <li><strong>Brew:</strong> filter coffee drips slowly through a two-part filter; gahwa is boiled in a pot.</li>
        <li><strong>In the cup:</strong> filter coffee gets milk and sugar; gahwa gets cardamom, and dates on the side.</li>
        <li><strong>Serving:</strong> a filter coffee is one full tumbler; gahwa is a quarter cup, refilled.</li>
      </ul>
      <p>
        Neither is better. One is the taste of an amma's kitchen at 6 AM. The other is the taste of being welcomed into
        someone else's.
      </p>

      <h2>Why it matters more than it looks</h2>
      <p>
        In 2015, UNESCO inscribed <strong>"Arabic coffee, a symbol of generosity"</strong> on its Representative List of
        the Intangible Cultural Heritage of Humanity, after a joint nomination by the UAE, Saudi Arabia, Oman and Qatar.
        Jordan joined the listing in 2024. The UNESCO description says it plainly: serving and drinking Arabic coffee is
        a daily ritual, served at weddings and gatherings, and a symbol of generosity, hospitality and respect.
      </p>
      <p>
        For the lakhs of Indians who've lived in the Gulf, that tracks. The first cup of gahwa at a colleague's home or a
        majlis is usually the moment you stop being a visitor. You learn the shake. You start keeping dates in your desk
        drawer. And when you fly home on leave, you catch yourself handing a guest a small cup with your right hand.
      </p>

      <h2>Coffee brings us together</h2>
      <p>
        That feeling is the whole idea behind our{" "}
        <Link to="/product/$slug" params={{ slug: "dallah-qahwa" }}>
          القهوة تجمعنا — Coffee Brings Us Together
        </Link>{" "}
        design: a traditional dallah, two finjan, and one line of Arabic that every Gulf-returned family understands. It's
        ₹799 on a tee and ₹449 on a mug, printed to order in India. Put the mug next to your filter coffee tumbler, and
        if the strong stuff is more your speed, there's{" "}
        <Link to="/product/$slug" params={{ slug: "slow-pour" }}>
          Slow Pour
        </Link>{" "}
        for the people who wait for the drip.
      </p>
      <p className="text-sm text-muted-foreground">
        Notes checked on 3 December 2026 against UNESCO's Intangible Cultural Heritage listing "Arabic coffee, a symbol
        of generosity" (2015, extended 2024), the Department of Culture and Tourism – Abu Dhabi's "Ghawa: The Essence of
        Hospitality and Respect", Abu Dhabi Culture's "Gahwa – Arabic coffee", and Qatar Tourism's "10 surprising facts
        about Arabic coffee". Customs vary by country, family and occasion; when in doubt, follow your host.
      </p>
    </>
  );
}
