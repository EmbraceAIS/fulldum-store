import { Link } from "@tanstack/react-router";

export const faq = [
  {
    q: "What does 'let's circle back in Jan' actually mean?",
    a: "Usually: nobody is going to look at this until the new year, and everyone knows it. It is the polite version of 'not this week'. If the task genuinely must close before 31 December, ask for a specific date and owner instead of accepting 'Jan'.",
  },
  {
    q: "How do I write an out-of-office reply that stops WhatsApp pings?",
    a: "Say the exact dates you are away, when you will reply, and who to contact for anything urgent, with that person's agreement. Keep it short, set it on email and your work chat status, and name one backup instead of leaving people to guess.",
  },
  {
    q: "Do unused casual or earned leaves lapse at the end of the year?",
    a: "It depends on your employer's leave policy and the rules that apply to your state and type of workplace. Many companies let casual leave lapse at year end while earned or privilege leave can be carried forward up to a limit. Check your HR policy or leave portal before 31 December; don't assume.",
  },
  {
    q: "Is it okay to take leave between Christmas and New Year?",
    a: "Yes, if your leave is approved and your handovers are done. The trick is to finish anything that needs a signature or another team before you go, because approvals also slow down in the last week.",
  },
];

export function Body() {
  return (
    <>
      <p>
        Somewhere around 22 December, the Indian office enters a strange, peaceful state. The meeting invites still
        arrive. The calendar still says "sync". But everyone in the room has quietly agreed that nothing important will
        happen until January. Laptops open, cameras off, and the unofficial national anthem of the week plays on repeat:
        <em> "Let's circle back in Jan."</em>
      </p>
      <p>
        It is not laziness. It is a truce. Clients are on holiday, approvers are "travelling", and half the team is
        already mentally on a train to their hometown. Here is a small survival guide to getting through the last week
        of December without starting a fire that someone will ask you to put out on 2 January.
      </p>

      <h2>The unspoken truce: 22 to 31 December</h2>
      <p>
        Watch how the office changes. The 10 AM stand-up becomes a 10:20 stand-up. Status updates shrink to "WIP". The
        person who used to reply in two minutes now replies after lunch with a thumbs-up. Nobody schedules anything new
        after the 24th, and if they do, it magically gets moved.
      </p>
      <p>
        The truce has rules, even if nobody wrote them down:
      </p>
      <ul>
        <li>Don't send a "quick review" request after 23 December and expect comments.</li>
        <li>Don't book a meeting on 31 December afternoon. You will be alone with your own slides.</li>
        <li>Don't start a new project thread. Start it in January, when people have the energy to pretend.</li>
        <li>Do reply to everything politely. The truce is about pace, not about disappearing.</li>
      </ul>

      <h2>Decoding corporate desi phrases of the last week</h2>
      <p>Every office has its own dialect. A rough translation guide for the season:</p>
      <ul>
        <li>
          <strong>"Let's circle back in Jan."</strong> This will not be discussed again in December. Possibly not in
          January either.
        </li>
        <li>
          <strong>"Out of office with limited access."</strong> I can see your message. I am choosing peace.
        </li>
        <li>
          <strong>"Looping in X, who can help."</strong> X is also on leave. Good luck, X.
        </li>
        <li>
          <strong>"Will check and revert."</strong> Sent at 4:55 PM on the 24th. Revert date: to be decided by the new
          year.
        </li>
        <li>
          <strong>"Let's take this offline."</strong> We will discuss it near the chai machine, where nothing is written
          down.
        </li>
        <li>
          <strong>"As discussed, sharing for visibility."</strong> Please note that I told you, in case January brings
          questions.
        </li>
        <li>
          <strong>"Happy holidays, team!"</strong> The last message anyone will answer this year.
        </li>
      </ul>

      <h2>The 3 PM chai and filter coffee survival run</h2>
      <p>
        By the last week, the real meetings happen at the pantry. At 3 PM, someone stands up, stretches, and says "chai?"
        Three people who were "busy" are suddenly free. In Bengaluru, Chennai or Hyderabad offices, it may be filter
        coffee from the machine downstairs; in Delhi or Mumbai, cutting chai from the stall outside.
      </p>
      <p>
        This is where the year's actual status gets exchanged: who is travelling, whose manager approved leave at the
        last minute, and which "urgent" task has been quietly parked. If you're running on your third cup and speaking
        slower than usual, you're in good company. Wear the mood: our{" "}
        <Link to="/product/$slug" params={{ slug: "caffeine-reset" }}>Caffeine Reset mug</Link> says "Please Speak
        Slowly", which is exactly the pace of the last working week. If you want the numbers behind your cups, read our
        guide to{" "}
        <Link to="/blog/$slug" params={{ slug: "chai-vs-coffee-caffeine-how-to-cut-back" }}>
          chai vs filter coffee caffeine
        </Link>
        .
      </p>

      <h2>What to actually close before 24 December</h2>
      <p>
        The truce is pleasant, but a few things are much harder to fix once people leave. Aim to finish these before the
        24th:
      </p>
      <ol>
        <li>
          <strong>Anything that needs someone else's approval.</strong> Expenses, invoices, access requests and sign-offs
          sit in inboxes that nobody opens over the holidays.
        </li>
        <li>
          <strong>Handovers.</strong> Write down what is pending, who owns it, and what "done" looks like. A short note
          beats a panicked call on the 30th.
        </li>
        <li>
          <strong>Your own leave application.</strong> Apply early, get it approved in writing, and add it to the team
          calendar.
        </li>
        <li>
          <strong>Timesheets, appraisals or year-end forms</strong> if your company has a December deadline. Check the
          HR portal rather than trusting memory.
        </li>
        <li>
          <strong>Anything promised to a client "before year end".</strong> Clients go on holiday too, but promises have
          a way of coming back in January.
        </li>
      </ol>

      <h2>How to write an OOO that prevents WhatsApp pings</h2>
      <p>
        A vague auto-reply invites follow-ups. "I am away" tells people nothing, so they message you on WhatsApp "just to
        check". A good out-of-office answers the three questions people actually have: when are you back, who can help
        now, and is this urgent enough to bother someone.
      </p>
      <p>A simple template:</p>
      <ul>
        <li>
          <em>
            "Hi, I'm out of office from 26 to 31 December and will reply when I'm back on 4 January. For anything urgent,
            please contact [colleague's name] at [email]. Happy holidays!"
          </em>
        </li>
      </ul>
      <p>A few tips that make it work:</p>
      <ul>
        <li>
          <strong>Ask your backup first.</strong> Naming someone without telling them is how "Looping in X" happens.
        </li>
        <li>
          <strong>Give exact dates</strong>, including the day you return, not "back next week".
        </li>
        <li>
          <strong>Update your chat status too</strong>, since many teams message on Slack, Teams or WhatsApp instead of
          email.
        </li>
        <li>
          <strong>Don't write "limited access" if you mean "no access".</strong> "Limited" sounds like an invitation.
        </li>
      </ul>

      <h2>Check your year-end leave lapse rules before 31 December</h2>
      <p>
        This is the least funny part of the week, and the one people forget. Leave rules differ by employer, by state and
        by type of workplace. In many companies, casual leave lapses at the end of the calendar year, while earned or
        privilege leave can be carried forward up to a limit set by policy. Some companies run their leave year
        differently. So don't rely on what a colleague at another company told you.
      </p>
      <p>Before 31 December:</p>
      <ul>
        <li>Open your HR policy or leave portal and check the balance for each leave type.</li>
        <li>See which types lapse, which carry forward, and whether there is a cap.</li>
        <li>If you have leave that will lapse and plans to use it, apply before the deadline, not on the 31st.</li>
        <li>If anything is unclear, ask HR in writing so you have the answer saved.</li>
      </ul>
      <p>
        And once the leave is booked, start counting down. Planning a longer break next year? Our{" "}
        <Link to="/blog/$slug" params={{ slug: "long-weekends-2027-india-leave-planner" }}>
          long weekends 2027 leave planner
        </Link>{" "}
        shows how a few leaves can stretch into longer breaks. The{" "}
        <Link to="/product/$slug" params={{ slug: "leave-ticket" }}>Leave Ticket tee</Link> puts it simply: the only
        countdown that matters.
      </p>

      <h2>The FullDum takeaway</h2>
      <p>
        The last week of December is not for heroics. Close what needs closing before the 24th, write an out-of-office
        that answers questions before they become pings, check your leave balance before it quietly lapses, and enjoy the
        3 PM chai run. Everything else can, officially, circle back in Jan.
      </p>
      <p>
        For the other side of December, see{" "}
        <Link to="/blog/$slug" params={{ slug: "december-night-out-cost-indian-metro-budget" }}>
          why a December night out costs more than you planned
        </Link>
        . Leave rules vary by employer and state, so check your own HR policy. Written 21 December 2026.
      </p>
    </>
  );
}
