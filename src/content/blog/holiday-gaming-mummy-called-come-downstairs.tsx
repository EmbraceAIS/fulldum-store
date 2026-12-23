import { Link } from "@tanstack/react-router";

export const faq = [
  {
    q: "Why do Indian parents call you downstairs right when the match gets good?",
    a: "Usually because something downstairs needs a person right now: guests at the door, a heavy bag to carry, a parcel to collect, or someone who wants to say hello to you. It feels perfectly timed only because parents call when the need comes up, not when your game is quiet. Agreeing on a simple signal, like 'one minute, finishing this round', helps both sides.",
  },
  {
    q: "How do I tell my squad I'll be gone for a bit without ruining their game?",
    a: "Say it early. If you know guests are coming or dinner is at a set time, tell your team before the match starts, and pick games or modes you can leave without letting others down. A short 'family time, back later' in chat is better than disappearing mid-round.",
  },
  {
    q: "Is it rude to play games when relatives visit during the holidays?",
    a: "Not if you balance it. Spend proper time with guests when they arrive and at meals, and keep longer sessions for quieter hours, like late evening after everyone has eaten. Most families are fine with gaming as long as it doesn't look like you're hiding from them.",
  },
  {
    q: "What's a fair way to share one TV or console between cousins?",
    a: "Agree on turns before you start, use a timer everyone can see, and pick games that let more people play together. Rotate who picks the next game so the same cousin isn't always choosing.",
  },
];

export function Body() {
  return (
    <>
      <p>
        It is the last week of December. College is shut, the office has quietly agreed that nothing happens till
        January, cousins have landed with suitcases and opinions, and the gaming setup has finally been reclaimed from
        the study table. You queue up, the round begins, and your squad is finally in sync. Then, from somewhere two
        floors down, comes the voice every desi gamer knows: <em>"Beta, neeche aao!"</em>
      </p>
      <p>
        It is never a casual moment. It is always the deciding round, the last life, the clutch. And downstairs, there
        is always a reason: guests at the door, a suitcase that needs carrying, a relative who "hasn't seen you since
        you were this small". This is a small, funny, genuinely useful guide to enjoying your holiday gaming without
        starting a family cold war.
      </p>

      <h2>Why "come downstairs" always lands at the worst moment</h2>
      <p>
        It feels like a conspiracy, but it is mostly maths of attention. You remember the interruptions that happened
        during tense moments, because those are the ones that sting. The calls that came while you were sitting in a
        menu or waiting in a lobby barely register.
      </p>
      <p>
        There's also a simpler reason: downstairs life runs on its own schedule. The doorbell doesn't check whether
        you're in a match, and relatives arrive when the train arrives, not when your game ends.
      </p>

      <h2>Decoding the downstairs calls of the holiday season</h2>
      <p>Every household has its own dialect. A rough translation guide for late December:</p>
      <ul>
        <li>
          <strong>"Beta, come down, guests are here!"</strong> Put on a decent shirt. Say hello. Stay for at least one
          round of namkeen.
        </li>
        <li>
          <strong>"Just come for two minutes."</strong> Two minutes is a unit of time that exists only in Indian homes.
          It can stretch to forty.
        </li>
        <li>
          <strong>"Your cousin wants to play too."</strong> Your solo session is now a tournament, and your cousin has
          already picked the controller.
        </li>
        <li>
          <strong>"Dinner is ready!"</strong> This one is not a request. Especially if biryani is involved.
        </li>
        <li>
          <strong>"The gas cylinder / water can / parcel is here."</strong> Congratulations, you are the household
          logistics department.
        </li>
        <li>
          <strong>"Switch it off, it's already late."</strong> It is 11 PM, which in this house counts as late, unless
          there's a serial on.
        </li>
      </ul>

      <h2>Make a holiday gaming truce with your parents</h2>
      <p>
        Most arguments about gaming at home are really about surprises. Parents don't know when you'll be free, and you
        don't know when they'll need you. A small agreement fixes most of it:
      </p>
      <ol>
        <li>
          <strong>Tell them your plan for the day.</strong> "I'll play in the afternoon, and I'm free from 6 PM for
          guests" is much easier to respect than silence behind a closed door.
        </li>
        <li>
          <strong>Agree on a warning.</strong> Ask if they can call once, and give you a minute or two to finish the
          round or reach a safe point. Most parents will happily do this if they know you'll actually come.
        </li>
        <li>
          <strong>Pick games you can pause or leave.</strong> If you know the evening will be busy, save the long,
          can't-quit matches for later and play shorter rounds instead.
        </li>
        <li>
          <strong>Show up properly when you're called.</strong> If you come down quickly and cheerfully, the next call
          will be a lot calmer.
        </li>
        <li>
          <strong>Keep one evening for family.</strong> A games night with cousins or a walk after dinner buys a lot of
          goodwill for the rest of the week.
        </li>
      </ol>
      <p>
        If the call itself has become a family joke, you're in good company. Our{" "}
        <Link to="/product/$slug" params={{ slug: "mummy-called" }}>Mummy Called tee and mug</Link> say it best: the
        raid was going well, then downstairs won.
      </p>

      <h2>Tell your squad before you vanish</h2>
      <p>
        Your teammates can't hear your mother. All they see is a player who suddenly stopped moving. A little
        communication keeps friendships intact:
      </p>
      <ul>
        <li>
          <strong>Give a heads-up before the match</strong> if you know guests, dinner or an errand is coming.
        </li>
        <li>
          <strong>Use a short, honest line</strong> like "family calling, back in 10" instead of going silent.
        </li>
        <li>
          <strong>Don't promise a time you can't keep.</strong> Remember, "two minutes" downstairs is rarely two
          minutes.
        </li>
        <li>
          <strong>Be kind when a teammate disappears too.</strong> Half your squad is probably in the same holiday
          house, with the same mother.
        </li>
      </ul>

      <h2>Sharing one screen with cousins: house rules that actually work</h2>
      <p>
        Holiday gaming often means one TV, one console or PC, and three cousins who all believe they are the best
        player in the family. Without rules, this ends in a sulk. With rules, it becomes the best part of the trip.
      </p>
      <ul>
        <li>
          <strong>Decide turns before starting.</strong> A fixed time per turn, visible on a phone timer, prevents
          most fights.
        </li>
        <li>
          <strong>Rotate who picks the game.</strong> The youngest cousin should get a turn to choose too.
        </li>
        <li>
          <strong>Prefer games everyone can join.</strong> Local multiplayer and co-op keep people playing together
          instead of watching one person play.
        </li>
        <li>
          <strong>Let the loser pick the next round's teams.</strong> It keeps things friendly and funny.
        </li>
        <li>
          <strong>Stop while it's still fun.</strong> Ending on a good match means everyone wants to play again
          tomorrow.
        </li>
      </ul>

      <h2>The biryani break and the clean plate</h2>
      <p>
        At some point, the controller has to be put down, because lunch has arrived. In a house full of relatives,
        holiday lunch is serious business, and nobody plays well on an empty stomach anyway. Eat properly, and if the
        post-lunch sleepiness hits, that's normal; our explainer on{" "}
        <Link to="/blog/$slug" params={{ slug: "why-biryani-makes-you-sleepy" }}>why biryani makes you sleepy</Link>{" "}
        covers what happens after a big plate.
      </p>
      <p>
        Two prints from our gamer drop sum up the meal perfectly. The{" "}
        <Link to="/product/$slug" params={{ slug: "biryani-coma" }}>Biryani Coma tee and mug</Link> are for the moment
        the plate is empty and the controller can wait. And if you finish everything Amma serves, the{" "}
        <Link to="/product/$slug" params={{ slug: "ammas-plate" }}>Amma's Plate tee</Link> celebrates the only score
        that matters at home: 100% cleared.
      </p>

      <h2>The FullDum takeaway</h2>
      <p>
        Holiday gaming is one of the small joys of the last week of December. Make a simple truce with your parents,
        warn your squad before you disappear, set fair turns with cousins, and eat the biryani while it's hot. When the
        call comes from downstairs, finish the round if you can, and go. The game will wait. The guests, and Amma's
        patience, usually won't.
      </p>
      <p>
        For the office side of the season, read our{" "}
        <Link to="/blog/$slug" params={{ slug: "last-week-of-december-indian-office-survival-guide" }}>
          last week of December office survival guide
        </Link>
        . Written 23 December 2026.
      </p>
    </>
  );
}
