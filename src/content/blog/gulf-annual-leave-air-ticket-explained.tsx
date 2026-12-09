import { Link } from "@tanstack/react-router";

const UAE_LAW = "https://uaelegislation.gov.ae/en/legislations/1541/download";
const DMCC_FAQ =
  "https://dmcc.ae/hubfs/o2-Website%202023%20Assets/o2-Website%202023-PDF%20Updates%20(Nov%2023)/Members/value%20added%20service/Disputes%20Centres%20resources/DMCC_Employment_FAQs-V3.pdf";
const KT = "https://www.khaleejtimes.com/uae/legal/dubai-does-uae-labour-law-specify-amount-to-be-given-as-annual-airfare-allowance";
const KSA_LAW = "https://www.hrsd.gov.sa/sites/default/files/2023-02/Labor.pdf";
const KSA_FIRM =
  "https://owaymirlaw.com/en/%d8%a7%d9%84%d8%aa%d8%b2%d8%a7%d9%85%d8%a7%d8%aa-%d8%b5%d8%a7%d8%ad%d8%a8-%d8%a7%d9%84%d8%b9%d9%85%d9%84-%d8%a8%d8%b4%d8%a3%d9%86-%d9%85%d8%af%d9%89-%d8%aa%d9%88%d9%81%d9%8a%d8%b1-%d8%aa%d8%b0%d8%a7/";
const QA_LAW = "https://www.almeezan.qa/LawArticles.aspx?LawTreeSectionID=12648&language=en&lawId=3961";
const QA_57 =
  "https://sherloc.unodc.org/cld/en/legislation/qat/law_no._14_of_2004_on_the_promulgation_of_labour_law/articles_4_33_57_and_93/law_no._14_of_2004_on_the_promulgation_of_labour_law.html";

export const faq = [
  {
    q: "Does UAE labour law give me a free air ticket home every year?",
    a: "No. Federal Decree-Law No. 33 of 2021 does not require an annual leave ticket. The DMCC employment FAQ puts it plainly: any annual ticket is entirely based on company policy. If your contract or company policy promises one, the employer has to honour it.",
  },
  {
    q: "Who pays my flight home when my job ends in the UAE?",
    a: "Usually the employer. Article 13 of the UAE labour law makes the employer bear the cost of repatriating the employee to the point of hire, unless the employee joins another employer or the contract ends for reasons due to the employee.",
  },
  {
    q: "Is an annual air ticket mandatory in Saudi Arabia?",
    a: "No. Article 40 of the Saudi Labour Law makes the employer pay the return ticket to the worker's home country when the employment relationship ends, but it does not require a ticket for annual leave. That is only owed if the contract or the company's work regulations promise it.",
  },
  {
    q: "How much annual leave do I get in the UAE, Saudi Arabia and Qatar?",
    a: "UAE: at least 30 days a year after one year of service. Saudi Arabia: at least 21 days, rising to 30 after five consecutive years with the same employer. Qatar: at least three weeks, rising to four after five years. In all three, the employer can set the leave dates around work needs.",
  },
];

export function Body() {
  return (
    <>
      <p>
        Every Gulf flat has one. A calendar on the fridge with a date circled in red, and a family WhatsApp
        group that has been asking "ticket book aaya?" since October. The leave ticket is not just a flight.
        It is the whole year's countdown.
      </p>
      <p>
        It is also the most misunderstood line in a Gulf job offer. Is your company <em>supposed</em> to pay
        for it? Every year, or every two? What if they give you cash instead? And what happens to the ticket if
        you resign in March? Here's what the labour laws of the UAE, Saudi Arabia and Qatar actually say, in
        plain words.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>
          <strong>Annual leave is the law.</strong> All three countries give you paid annual leave.
        </li>
        <li>
          <strong>An annual ticket is usually not.</strong> In the UAE and Saudi Arabia, the yearly flight home
          is a benefit your contract or company policy gives you, not something the labour law requires.
        </li>
        <li>
          <strong>The final ticket home is the law.</strong> When the job ends, the employer generally has to
          pay to send you back, with some exceptions.
        </li>
      </ul>

      <h2>UAE: leave is guaranteed, the ticket is in your contract</h2>
      <p>
        Under{" "}
        <a href={UAE_LAW} target="_blank" rel="noopener">
          Federal Decree-Law No. 33 of 2021
        </a>
        , in force since 2 February 2022, you get at least <strong>30 days of paid annual leave</strong> for
        each year of service, and two days a month if you have worked more than six months but less than a
        year (Article 29). Your employer can fix the dates around work, but has to tell you at least a month in
        advance.
      </p>
      <p>
        The law says nothing about an annual flight home. The{" "}
        <a href={DMCC_FAQ} target="_blank" rel="noopener">
          DMCC employment FAQ
        </a>{" "}
        answers it in one word, "No", and adds that any annual airline ticket "is entirely based on company
        policy". So the first place to look is your offer letter, not the law.
      </p>
      <p>
        If your contract does promise a ticket, the wording matters. A legal expert writing in{" "}
        <a href={KT} target="_blank" rel="noopener">
          Khaleej Times
        </a>{" "}
        explains that "air fare costs" can mean the whole fare, while an "air fare allowance" may only get you
        the fixed amount written in the contract, even if December fares are higher.
      </p>
      <p>
        What the UAE law <em>does</em> guarantee is the trip home at the end. Article 13 makes the employer
        bear the cost of your repatriation to your point of hire, unless you join another employer or the
        contract ends for reasons due to you.
      </p>

      <h2>Saudi Arabia: 21 days, then 30, and the exit ticket is on them</h2>
      <p>
        The{" "}
        <a href={KSA_LAW} target="_blank" rel="noopener">
          Saudi Labour Law
        </a>{" "}
        gives at least <strong>21 days of paid annual leave</strong>, rising to <strong>30 days</strong> once
        you complete five consecutive years with the same employer (Article 109). You are supposed to take it
        in the year it is due; you can't give it up for cash while you are still employed.
      </p>
      <p>
        Article 40 lists what the employer pays for a non-Saudi worker: recruitment fees, iqama and work
        permit fees and renewals, exit and re-entry fees, and{" "}
        <strong>the return ticket to your home country when the job ends</strong>. The worker pays the return
        fare only if unfit for work or leaving without a legitimate reason.
      </p>
      <p>
        There is no clause requiring an annual leave ticket. A Jeddah law firm,{" "}
        <a href={KSA_FIRM} target="_blank" rel="noopener">
          Owaymir Al-Sufiani
        </a>
        , notes that it is owed only if the contract or the company's work regulations say so, and that when the
        ticket is tied to actually travelling, you generally can't claim cash for a trip you didn't take
        unless the contract allows it.
      </p>

      <h2>Qatar: three weeks, then four, and repatriation within two weeks</h2>
      <p>
        Under{" "}
        <a href={QA_LAW} target="_blank" rel="noopener">
          Qatar's Labour Law No. 14 of 2004
        </a>
        , after a full year you get at least <strong>three weeks</strong> of paid annual leave, and{" "}
        <strong>four weeks</strong> once you have five years or more (Article 79). The employer sets the dates,
        can split the leave into no more than two parts with your consent, and you can't waive it.
      </p>
      <p>
        At the end of service,{" "}
        <a href={QA_57} target="_blank" rel="noopener">
          Article 57
        </a>{" "}
        makes the employer return you, at its cost, to the place you were recruited from or another agreed
        place, and complete it within two weeks of the contract ending. If you join another employer before
        leaving Qatar, that duty passes to the new employer. The annual leave ticket, again, comes from your
        contract.
      </p>

      <h2>Five questions to ask before you count down</h2>
      <ol>
        <li>
          <strong>Every year or every two?</strong> Contracts differ. Know your cycle before you promise
          anyone a December visit.
        </li>
        <li>
          <strong>Ticket or allowance?</strong> A booked ticket and a fixed cash allowance are not the same
          thing in peak season.
        </li>
        <li>
          <strong>Just you, or the family too?</strong> Family tickets are a contract benefit like
          your own, so check whether your spouse and children are named.
        </li>
        <li>
          <strong>Which class and which city?</strong> If the contract names a class or a destination, such
          as your point of hire, that is what the company is paying for, not wherever your cousin's wedding is
          this year.
        </li>
        <li>
          <strong>What if I resign?</strong> Ask how an unused or part-year ticket is settled in your final
          dues, and get the answer in writing.
        </li>
      </ol>
      <p>
        Oman, Kuwait and Bahrain have their own labour laws, and free zones and government jobs can follow
        separate rules too. Whatever country you are in, your contract and the company handbook are the
        documents that decide the ticket. This is general information, not legal advice; for a dispute, talk
        to your country's labour ministry or a lawyer.
      </p>

      <h2>Before you fly</h2>
      <p>
        Once the ticket is sorted, the next question is the suitcase. Read{" "}
        <Link to="/blog/$slug" params={{ slug: "what-can-you-bring-to-india-duty-free" }}>
          what you can bring to India duty-free in 2026
        </Link>{" "}
        before you start packing gifts for the whole family.
      </p>
      <p>
        And if the countdown on the fridge is the best part of your year, our Leave Ticket tee and mug say it
        for you: an annual-leave ticket stub, no airline logos, for the only countdown that matters.
      </p>
    </>
  );
}
