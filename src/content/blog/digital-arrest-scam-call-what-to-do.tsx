import { Link } from "@tanstack/react-router";

const I4C_ADVISORY = "https://cybercrime.gov.in/pdf/Advisories/ADVISORYTAU-ADV-003DigitalArrest06.03.2025.pdf";
const NCRP = "https://cybercrime.gov.in/";
const CHAKSHU = "https://sancharsaathi.gov.in/sfc/";
const MKB = "https://newsonair.gov.in/pm-modi-shares-his-thought-in-mann-ki-baat-programme-on-akashvani/";

export const faq = [
  {
    q: "Is digital arrest real in India?",
    a: "No. The Indian Cyber Crime Coordination Centre (I4C) says there is no concept of digital arrest under any Indian law. Real police, CBI, ED or RBI officials do not arrest anyone over a video call or ask for money to close a case.",
  },
  {
    q: "What should I do if I get a digital arrest call?",
    a: "Hang up. Don't share Aadhaar, PAN, bank details or OTPs, and don't install any app they ask for. Tell a family member, and if you are worried a real case exists, call your local police station on a number you look up yourself.",
  },
  {
    q: "Where do I report a digital arrest scam?",
    a: "If money was lost or you shared bank details, call the national cyber crime helpline 1930 straight away and file a complaint on cybercrime.gov.in. If no money was lost, report the number on Chakshu on the Sanchar Saathi portal, within 30 days.",
  },
  {
    q: "Can I just disconnect a call from someone claiming to be the police?",
    a: "Yes. You are not obliged to stay on any call or video call with a stranger. A genuine agency will contact you in writing or ask you to come to a police station; it will not keep you on camera or demand a transfer.",
  },
];

export function Body() {
  return (
    <>
      <p>
        In every desi house, a phone call from Mummy means one of three things: dinner is ready, someone is
        coming over, or you forgot to call back. Our Mummy Called tee is about the first one: the game was going
        well, and then downstairs won.
      </p>
      <p>
        There is another kind of call going around that is not funny at all. A stranger says he is from the
        police, the CBI, customs or the RBI. He says your Aadhaar was used in a parcel full of drugs, or your bank
        account is part of a money-laundering case. Then he says you are under <em>"digital arrest"</em>: stay on
        this video call, tell nobody, and transfer money to "verify" your account. It is a scam, and it targets
        exactly the people who pick up every call politely: our parents.
      </p>
      <p>Here is how it works, the one line to remember, and what to do, in plain words you can forward to the family group.</p>

      <h2>First, the one fact that ends the call</h2>
      <p>
        <strong>There is no such thing as a digital arrest.</strong> The Indian Cyber Crime Coordination Centre
        (I4C), under the Ministry of Home Affairs, says it directly in its{" "}
        <a href={I4C_ADVISORY} target="_blank" rel="noopener">
          advisory on the scam
        </a>
        : "There is no concept of Digital Arrest under any Indian Laws," and "Real law enforcement won't arrest
        you digitally." No officer will keep you on a video call, and no officer will ask you to send money to
        settle a case.
      </p>

      <h2>How the call usually goes</h2>
      <p>The I4C advisory lays out the pattern. Once you know the script, it is easy to spot:</p>
      <ol>
        <li>
          <strong>The official-sounding call.</strong> Often an automated (IVR) message first, then an "officer" from
          Mumbai Police, Delhi Police, the CBI, the narcotics department, the RBI, the telecom department or the
          Enforcement Directorate. The number may be spoofed to look genuine.
        </li>
        <li>
          <strong>The scare.</strong> A courier parcel with drugs or fake passports in your name, your Aadhaar or
          mobile number used in a crime, "illegal money" in your account, or a family member supposedly arrested
          or in an accident.
        </li>
        <li>
          <strong>The "digital confinement".</strong> You are told to stay on a Skype or WhatsApp video call, alone,
          sometimes for hours, while people in uniforms sit in what looks like a police station. It is a set.
        </li>
        <li>
          <strong>The ask.</strong> Money to "clear your name", "verify your funds" or keep the case quiet.
        </li>
      </ol>
      <p>
        Notice what every step needs: you, scared, alone, and in a hurry. Take away any one of those and the scam
        falls apart.
      </p>

      <h2>Ruko, Socho, Action lo</h2>
      <p>
        In his Mann Ki Baat broadcast on 27 October 2024, the Prime Minister warned about digital arrest and gave{" "}
        <a href={MKB} target="_blank" rel="noopener">
          three steps
        </a>{" "}
        that are easy to remember even when your heart is racing:
      </p>
      <ul>
        <li>
          <strong>Ruko (stop).</strong> Don't panic, and don't share any personal or bank details.
        </li>
        <li>
          <strong>Socho (think).</strong> No genuine agency questions you like this on a call or asks you for money.
        </li>
        <li>
          <strong>Action lo (act).</strong> Call 1930, report on cybercrime.gov.in, tell your family, and keep a
          record (screenshots, numbers, a recording if you can).
        </li>
      </ul>

      <h2>If the call is happening right now</h2>
      <ol>
        <li>
          <strong>Disconnect.</strong> You are allowed to hang up on anyone, whatever badge they show on camera.
        </li>
        <li>
          <strong>Don't share</strong> Aadhaar, PAN, bank details, OTPs or UPI PINs. Don't install any app or open any
          link they send.
        </li>
        <li>
          <strong>Call someone at home.</strong> A son, a daughter, a neighbour. The I4C advisory says to speak to
          relatives and friends before transferring any money. The scam only works while you are alone.
        </li>
        <li>
          <strong>Verify yourself.</strong> If you are worried a real case exists, call or visit your nearest police
          station on a number you look up, never one the caller gave you.
        </li>
      </ol>

      <h2>Where to report it</h2>
      <ul>
        <li>
          <strong>Money gone, or bank details shared:</strong> call <strong>1930</strong>, the national cyber crime
          helpline, immediately, then file a complaint on{" "}
          <a href={NCRP} target="_blank" rel="noopener">
            cybercrime.gov.in
          </a>{" "}
          and call your bank. Speed matters: the sooner it is reported, the better the chance of stopping the money.
        </li>
        <li>
          <strong>No money lost, just a suspicious call:</strong> report the number on{" "}
          <a href={CHAKSHU} target="_blank" rel="noopener">
            Chakshu on the Sanchar Saathi portal
          </a>{" "}
          of the Department of Telecommunications. It asks for reports within 30 days.
        </li>
      </ul>

      <h2>The five-minute talk to have with your parents</h2>
      <p>
        If you live away from home, in another city or in the Gulf, this is worth one Sunday call. Keep it short and
        kind; nobody falls for this because they are silly. They fall for it because the callers are professionals
        who use fear.
      </p>
      <ol>
        <li>Say the one line: "Police never arrest anyone on a video call. If someone says that, cut the call."</li>
        <li>Agree on a family rule: no money moves after a scary call until they have spoken to you.</li>
        <li>Save 1930 in their phone as "Cyber Crime Helpline".</li>
        <li>Tell them it is fine to be rude to strangers on the phone. Really.</li>
        <li>Ask them to call you if anything feels off, any time, even during your meetings.</li>
      </ol>
      <p>
        Because the only call that should make anyone drop everything is the old one: Mummy, from downstairs,
        saying the food is getting cold. That one we put on a{" "}
        <Link to="/product/$slug" params={{ slug: "mummy-called" }}>
          tee and a mug
        </Link>
        . And if you are flying home to have this talk in person, here is{" "}
        <Link to="/blog/$slug" params={{ slug: "gulf-to-india-baggage-allowance-gift-suitcase" }}>
          how to pack the gift suitcase
        </Link>
        .
      </p>
      <p>
        Facts here are from the I4C advisory on digital arrest (TAU/ADV/003, 6 March 2025), the National Cyber Crime
        Reporting Portal, the Sanchar Saathi portal and Akashvani's report of the 27 October 2024 Mann Ki Baat,
        checked on 13 December 2026. This is general safety information, not legal advice.
      </p>
    </>
  );
}
