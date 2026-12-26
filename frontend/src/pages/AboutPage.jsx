import { Link } from "react-router-dom";
import { Breadcrumbs, PageShell } from "../components/site/SiteChrome";
import SignupCta from "../components/site/SignupCta";

export default function AboutPage() {
  return (
    <PageShell>
      <div className="max-w-2xl pt-8">
        <Breadcrumbs items={[["Home", "/"], ["About"]]} />
        <h1 className="display mt-3 text-[42px] font-extrabold sm:text-[60px]">About NoExcuses Badminton</h1>
        <div className="ne-prose mt-6">
          <p>
            NoExcuses Badminton is a free app for people who play with the same badminton group again and again. It
            answers the questions that come up every week: who is winning, who plays next, and who still owes for the court.
          </p>
          <p>
            It runs on the web, iPhone and Android with one account. It shows no ads, and we do not sell your data. The{" "}
            <Link to="/privacy">privacy policy</Link> explains what is stored and who can see it.
          </p>
          <h2>What it does</h2>
          <ul>
            <li><Link to="/badminton-score-tracker">Tracks scores and rankings</Link> for singles and doubles</li>
            <li><Link to="/badminton-match-generator">Plans fair matches</Link> for whoever turned up</li>
            <li><Link to="/badminton-tournament-maker">Runs round-robin tournaments</Link> with a public results page</li>
            <li><Link to="/badminton-cost-splitter">Splits court and shuttle costs</Link></li>
          </ul>
          <h2>How we write our guides</h2>
          <ul>
            <li><strong>Official sources first.</strong> Rules are checked against the Badminton World Federation, and Singapore court rates against ActiveSG. We link to the source.</li>
            <li><strong>Dated.</strong> Every guide shows when it was last updated. Prices also say when they were checked.</li>
            <li><strong>Honest about our own app.</strong> When a guide mentions NoExcuses Badminton, it describes what the app does today, including what it does not do.</li>
            <li><strong>Not sponsored.</strong> No venue, brand or organisation pays to appear in a guide.</li>
          </ul>
          <h2>Found a mistake?</h2>
          <p>
            Tell us through the <Link to="/support">support page</Link>. We will check it, correct the guide and change the
            date at the top.
          </p>
        </div>
      </div>
      <div className="mt-14"><SignupCta where="about" /></div>
    </PageShell>
  );
}
