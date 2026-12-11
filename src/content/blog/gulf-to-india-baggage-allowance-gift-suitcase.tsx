import { Link } from "@tanstack/react-router";

const AIX_UAE = "https://www.airindiaexpress.com/en-ae/book-flights/";
const INDIGO_ALLOWANCE = "https://www.goindigo.in/baggage/baggage-allowance.html";
const INDIGO_POLICY = "https://www.goindigo.in/information/baggage-policy.html";
const INDIGO_TERMS = "https://www.goindigo.in/information/itinerary-information.html";
const INDIGO_DG = "https://www.goindigo.in/baggage/dangerous-goods-policy.html";
const DGCA_CIRCULAR =
  "https://www.dgca.gov.in/digigov-portal/Upload?attachId=It%2B0TP06x06YSOsdpSINLg%3D%3D&flag=iframeAttachView";

export const faq = [
  {
    q: "How many kg can I take from the Gulf to India?",
    a: "On most standard economy fares, 30 kg of checked baggage plus a 7 kg cabin bag. Air India Express gives 30 kg on Xpress Value and Classic from the UAE (20 kg on select routes) and none on Xpress Lite. IndiGo gives 30 kg on standard fares from Dubai, Abu Dhabi, Sharjah, Doha, Muscat, Kuwait, Bahrain and Riyadh. Your booking shows the exact figure.",
  },
  {
    q: "Can I pack a power bank in my checked suitcase?",
    a: "No. Power banks and spare lithium batteries go in your hand baggage only. Under the DGCA's November 2025 circular you also cannot use or charge them during the flight, and they must not go in the overhead bin. Keep them under the seat in front of you.",
  },
  {
    q: "Is 30 kg one bag or two?",
    a: "IndiGo's 30 kg from the Gulf is up to two pieces, and no single checked bag on an international flight can weigh more than 32 kg. So one 30 kg bag or two bags that add up to 30 kg both work. A third bag costs extra.",
  },
  {
    q: "Can I check in a cardboard box from the Gulf?",
    a: "Usually yes, if it is properly packed with a flat surface and within the size limit of 158 cm (length + width + height). IndiGo's rules for flights from Dammam are stricter: no blanket-wrapped bags, no bags tied with loose rope, and boxes no bigger than 76 x 51 x 31 cm.",
  },
];

export function Body() {
  return (
    <>
      <p>
        There is a suitcase in every Gulf flat that starts filling up in October. One shirt for you, and then
        the rest: perfume for your brother, dates for the neighbours, chocolates for every cousin, a new phone
        for Appa and a non-stick pan Amma did not ask for but will use for ten years. The joke on our tee is
        not really a joke. It is one bag for me, and the rest is gifts.
      </p>
      <p>
        It is also where trips go wrong. The counter says you are 6 kg over, the box you taped at midnight is
        too big, or security pulls out the power bank you packed in the big bag. Here is what the airlines
        actually allow on the Gulf to India route this December, and how to pack so nothing gets left at the
        airport.
      </p>

      <h2>How much can you carry? It depends on the fare, not the airline</h2>
      <p>
        On most standard economy fares from the Gulf to India, you get <strong>30 kg of checked baggage</strong>{" "}
        and a <strong>7 kg cabin bag</strong>. But the cheapest fares now often include no checked bag at all,
        so read the fare name before you pay.
      </p>
      <ul>
        <li>
          <strong>Air India Express from the UAE:</strong> Xpress Lite is 7 kg cabin only, no checked bag.
          Xpress Value and Xpress Classic include 30 kg checked (20 kg on select routes), and Xpress Flex
          includes 35 kg (25 kg on select routes), per the{" "}
          <a href={AIX_UAE} target="_blank" rel="noopener">
            airline's UAE booking page
          </a>
          .
        </li>
        <li>
          <strong>IndiGo:</strong> 30 kg per adult and child on standard fares to and from Abu Dhabi, Dubai,
          Sharjah, Doha, Muscat, Kuwait, Bahrain, Dammam and Riyadh, in up to two pieces (
          <a href={INDIGO_ALLOWANCE} target="_blank" rel="noopener">
            IndiGo baggage allowance
          </a>
          ,{" "}
          <a href={INDIGO_TERMS} target="_blank" rel="noopener">
            booking terms
          </a>
          ). From Jeddah and Madinah it is 30 kg including Zamzam water. The Lite fare has no checked bag.
        </li>
        <li>
          <strong>One bag can't be a monster.</strong> IndiGo caps every checked piece on international flights
          at <strong>32 kg</strong> and <strong>158 cm</strong> (length + width + height), per its{" "}
          <a href={INDIGO_POLICY} target="_blank" rel="noopener">
            baggage policy
          </a>
          . Two 15 kg bags are easier on everyone's back than one 30 kg one.
        </li>
      </ul>
      <p>
        Airlines change these numbers and the "select routes" are not always named, so the allowance printed on
        your own booking is the one that counts. Take a screenshot of it before you leave for the airport. If you
        know you will be over, adding extra baggage online before the flight is usually cheaper than paying at
        the counter.
      </p>

      <h2>The power bank goes in your hand bag. Always.</h2>
      <p>
        This is the rule that catches the most people. Power banks and spare lithium batteries are{" "}
        <strong>banned from checked baggage</strong>. They travel with you in the cabin. India's DGCA went
        further in its{" "}
        <a href={DGCA_CIRCULAR} target="_blank" rel="noopener">
          November 2025 advisory circular
        </a>
        : you cannot use a power bank or charge one during the flight, and power banks must not go in the
        overhead bin, because a fire there is hard to spot. Keep it under the seat in front of you.
      </p>
      <p>
        IndiGo's{" "}
        <a href={INDIGO_DG} target="_blank" rel="noopener">
          dangerous goods page
        </a>{" "}
        also says the capacity must be printed on the battery and anything over 160 Wh is not allowed. Bought
        a power bank as a gift? It still goes in your hand baggage, in its box or a plastic bag, with the terminals
        covered.
      </p>

      <h2>The famous cardboard box</h2>
      <p>
        The taped-up carton is a Gulf airport classic, and most airlines accept one as checked baggage if it is
        properly packed and within the size limit. Flights from Dammam on IndiGo are stricter. Its policy only
        accepts suitcases, duffle bags or cardboard boxes "properly packed with at least one flat surface", no
        bigger than 76 x 51 x 31 cm, and refuses bags tied with loose rope, blanket-wrapped bags and any bag
        without a flat surface. Wherever you fly from, a box that is square, taped all round and labelled with
        your name and Indian phone number gets through faster.
      </p>

      <h2>How to pack the gift suitcase</h2>
      <ol>
        <li>
          <strong>Weigh it at home.</strong> A cheap hand-held luggage scale pays for itself the first time it
          saves you from repacking on the airport floor.
        </li>
        <li>
          <strong>Heavy things flat at the bottom, near the wheels.</strong> Dates, chocolates and tins go low.
          Clothes go on top and in the gaps, where they double as padding.
        </li>
        <li>
          <strong>Bottles in the middle, wrapped.</strong> Perfume and oils go in a zip bag, wrapped in a
          T-shirt, in the centre of the case, never against the shell.
        </li>
        <li>
          <strong>Electronics and gold with you.</strong> Phones, watches, laptops and jewellery travel in your
          cabin bag, with the bills. You will want the bills at customs anyway.
        </li>
        <li>
          <strong>Make a list per person.</strong> When you open the case at home, the list settles every "where
          is mine?" in about four seconds.
        </li>
      </ol>

      <h2>Before you shut the lid</h2>
      <p>
        Weight is the airline's problem; value is customs'. Before you pack a second phone or a gold chain, read{" "}
        <Link to="/blog/$slug" params={{ slug: "what-can-you-bring-to-india-duty-free" }}>
          what you can bring to India duty-free in 2026
        </Link>
        . And if you are still checking whether your company pays for the flight, start with{" "}
        <Link to="/blog/$slug" params={{ slug: "gulf-annual-leave-air-ticket-explained" }}>
          our leave ticket explainer
        </Link>
        .
      </p>
      <p>
        Baggage rules here were checked on the airlines' own pages on 11 December 2026 and can change; your
        booking confirmation is the final word. And if your suitcase is mostly other people's presents, our One Bag
        for Me tee and mug say it before anyone at home can.
      </p>
    </>
  );
}
