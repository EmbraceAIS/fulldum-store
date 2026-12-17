import { Link } from "@tanstack/react-router";

const DOPT_OM = "https://www.govtstaff.com/2026/07/gazetted-holidays-2027-for-central-government-offices-of-delhi-new-delhi.html";
const DOPT = "https://dopt.gov.in/";

export const faq = [
  {
    q: "How many long weekends are there in 2027?",
    a: "On the central government's 2027 list, four holidays fall on a Friday or a Monday and give three-day weekends with no leave: Good Friday (26–28 March), Mahavir Jayanti (17–19 April), Bakrid (15–17 May) and Diwali (29–31 October). Four more turn into four-day breaks with one day of leave.",
  },
  {
    q: "What is the best leave plan for 2027?",
    a: "Holi falls on Tuesday 23 March and Good Friday on 26 March. Take leave on Monday 22, Wednesday 24 and Thursday 25 March and you get nine days off, Saturday 20 to Sunday 28 March, for three leave days. For one leave day, Friday 16 April joins Ram Navami and Mahavir Jayanti into five days off.",
  },
  {
    q: "Which 2027 holidays fall on a weekend?",
    a: "Independence Day and Milad-un-Nabi (both Sunday 15 August), Gandhi Jayanti (Saturday 2 October), Dussehra (Saturday 9 October), Guru Nanak's Birthday (Sunday 14 November) and Christmas (Saturday 25 December). Central government offices get no substitute day off for these.",
  },
  {
    q: "Does the central government holiday list apply to private companies?",
    a: "No. It covers central government offices. Private companies set their own list under state rules, and many use the national holidays as a base, so check your HR portal before you book anything.",
  },
];

export function Body() {
  return (
    <>
      <p>
        Every December, the same thing happens in every desi office group chat. Someone forwards next year's holiday
        list, and within ten minutes the whole team has stopped working and started counting. "Holi is Tuesday? Bro.
        Bridge day." Leave planning is the one spreadsheet nobody has to be asked to make.
      </p>
      <p>
        So we made it for you. Here's 2027, worked out: which holidays land on a weekend (sorry), which ones hand you a
        free long weekend, and where one or two leave days buy you the most time off.
      </p>

      <h2>First, the list we're using</h2>
      <p>
        These dates are from the central government's 2027 holiday list, issued by the Department of Personnel and
        Training on 16 July 2026 for central government offices in Delhi and New Delhi (
        <a href={DOPT_OM} target="_blank" rel="noopener">the full order is reproduced here</a>; DoPT posts it on{" "}
        <a href={DOPT} target="_blank" rel="noopener">dopt.gov.in</a>). It has 17 gazetted holidays, and employees can
        also take any two restricted holidays (RH) from a separate list.
      </p>
      <p>
        Your office may differ. Central offices outside Delhi swap three of the holidays for local festivals (a Chennai
        office may close for Pongal, for example), and private companies make their own list. Most keep the big
        national ones, so use this as your starting grid and check it against your HR portal. Festival dates that
        depend on the moon, such as Id, can also shift by a day.
      </p>

      <h2>The bad news: six holidays fall on a weekend</h2>
      <p>
        2027 is not generous. Six of the 17 holidays land on a Saturday or a Sunday, and there's no substitute day off
        for them:
      </p>
      <ul>
        <li>Independence Day and Milad-un-Nabi, both on <strong>Sunday 15 August</strong></li>
        <li>Gandhi Jayanti, <strong>Saturday 2 October</strong></li>
        <li>Dussehra, <strong>Saturday 9 October</strong></li>
        <li>Guru Nanak's Birthday, <strong>Sunday 14 November</strong></li>
        <li>Christmas, <strong>Saturday 25 December</strong></li>
      </ul>
      <p>That leaves 11 weekday holidays for a five-day-week office. Time to use them properly.</p>

      <h2>Free long weekends (no leave needed)</h2>
      <p>Four holidays fall on a Friday or a Monday. Three days off each, zero leave:</p>
      <ul>
        <li><strong>26–28 March</strong> (Fri–Sun): Good Friday</li>
        <li><strong>17–19 April</strong> (Sat–Mon): Mahavir Jayanti</li>
        <li><strong>15–17 May</strong> (Sat–Mon): Bakrid</li>
        <li><strong>29–31 October</strong> (Fri–Sun): Diwali</li>
      </ul>

      <h2>Bridge days: one leave, a much longer break</h2>
      <p>
        These are the holidays that sit one working day away from a weekend. Take that one day and you get four or five
        days off:
      </p>
      <ul>
        <li>
          <strong>23–26 January, 4 days:</strong> Republic Day is a Tuesday. Take Monday 25 January.
        </li>
        <li>
          <strong>20–23 March, 4 days:</strong> Holi is also a Tuesday. Take Monday 22 March.
        </li>
        <li>
          <strong>15–19 April, 5 days:</strong> Ram Navami is Thursday 15 April and Mahavir Jayanti is Monday 19 April.
          Take Friday 16 April and the whole stretch is yours. Best value of the year for a single leave.
        </li>
        <li>
          <strong>20–23 May, 4 days:</strong> Buddha Purnima is a Thursday. Take Friday 21 May.
        </li>
      </ul>

      <h2>The big one: 9 days off in March for 3 leaves</h2>
      <p>
        This is the one the group chat will fight over. Holi is <strong>Tuesday 23 March</strong> and Good Friday is{" "}
        <strong>Friday 26 March</strong>. Take leave on Monday 22, Wednesday 24 and Thursday 25 March, and you're off
        from <strong>Saturday 20 to Sunday 28 March</strong>. Nine days, three leaves. If your office gives restricted
        holidays, Holika Dahan on Monday 22 March is on the RH list, which brings it down to two.
      </p>
      <p>
        Fair warning: everyone else has done the same maths. If you want this week, apply early and be nice to your
        manager in January.
      </p>

      <h2>If you get restricted holidays</h2>
      <p>
        Central government staff get two RH a year, and a few of them line up nicely in 2027. Use them wisely, because
        two is all you get:
      </p>
      <ul>
        <li>
          <strong>14–17 January, 4 days:</strong> Makar Sankranti (Thursday 14) and Pongal (Friday 15) are both on the
          RH list. Use both and Pongal week becomes a long weekend.
        </li>
        <li>
          <strong>7–10 October, 4 days:</strong> Mahashtami and Mahanavami (Thursday 7 and Friday 8) run into Dussehra on
          Saturday.
        </li>
        <li>
          <strong>28–31 October, 4 days:</strong> Naraka Chaturdasi (Thursday 28) plus Diwali on Friday.
        </li>
        <li>
          <strong>24–26 December, 3 days:</strong> Christmas Eve is a Friday. Christmas itself is a Saturday, so this is
          how you rescue it.
        </li>
      </ul>

      <h2>Coming home from the Gulf?</h2>
      <p>
        If you work in the UAE, Saudi Arabia or Qatar, your days off follow the local calendar, not this one. But the
        family at home runs on Indian holidays, so this list is still the one that decides when the cousins are free,
        when the wedding gets fixed, and when fares go up. Diwali week (29–31 October) and the March Holi stretch will
        be the expensive ones. If you're still working out whether your employer pays the flight, read{" "}
        <Link to="/blog/$slug" params={{ slug: "gulf-annual-leave-air-ticket-explained" }}>
          our leave ticket explainer
        </Link>
        , and before you pack, the{" "}
        <Link to="/blog/$slug" params={{ slug: "gulf-to-india-baggage-allowance-gift-suitcase" }}>
          baggage allowance and gift suitcase rules
        </Link>
        .
      </p>

      <h2>How to actually get the leave approved</h2>
      <ol>
        <li>
          <strong>Apply in January.</strong> Popular weeks go to whoever asks first. Block the dates on the team
          calendar the day your leave is approved.
        </li>
        <li>
          <strong>Check your leave policy.</strong> Some companies count a weekend in the middle of a leave block as
          leave (the "sandwich" rule). If yours does, a Friday-and-Monday plan can cost more days than you think.
        </li>
        <li>
          <strong>Don't book non-refundable tickets</strong> until the leave is approved in writing.
        </li>
        <li>
          <strong>Hand over properly.</strong> The best way to keep a long leave is to make sure nobody needs to call
          you during it.
        </li>
      </ol>

      <h2>The FullDum takeaway</h2>
      <p>
        Whether it's three days in May or nine in March, there's only one countdown that matters, and it starts the
        day your leave gets approved. We made a{" "}
        <Link to="/product/$slug" params={{ slug: "leave-ticket" }}>
          tee and a mug for exactly that feeling
        </Link>
        : Leave Ticket, an annual-leave ticket stub for the trip home. It's ₹799 for the tee and ₹449 for the mug,
        printed to order in India.
      </p>
      <p>
        Holiday dates and days are from the Department of Personnel and Training's office memorandum of 16 July 2026
        on holidays for central government offices in 2027 (Delhi / New Delhi list), checked against the calendar on
        17 December 2026. Your employer's list may differ; check it before you plan.
      </p>
    </>
  );
}
