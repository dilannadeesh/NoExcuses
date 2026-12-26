import { Link, useParams } from "react-router-dom";
import { GUIDES, getGuide } from "../content/guideMeta.js";
import { GUIDE_BODIES } from "../content/guideBodies.jsx";
import { formatDate } from "../seo/site.js";
import { Breadcrumbs, Faq, PageShell } from "../components/site/SiteChrome";
import SignupCta from "../components/site/SignupCta";
import { RelatedLinks } from "./FeaturePage";
import NotFoundPage from "./NotFoundPage";

export function GuidesPage() {
  return (
    <PageShell>
      <div className="max-w-2xl pt-8">
        <Breadcrumbs items={[["Home", "/"], ["Guides"]]} />
        <h1 className="display mt-3 text-[42px] font-extrabold sm:text-[60px]">Badminton guides</h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          For the person in the group chat who ends up organising everything: rules, fair games, rankings, tournaments and
          money.
        </p>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {GUIDES.map((g) => (
            <li key={g.slug} className="py-6">
              <h2 className="text-xl font-semibold leading-snug tracking-tight">
                <Link to={`/guides/${g.slug}`} className="hover:text-lime">{g.title}</Link>
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{g.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-14"><SignupCta where="guides" /></div>
    </PageShell>
  );
}

export function GuidePage() {
  const { slug } = useParams();
  const g = getGuide(slug);
  if (!g) return <NotFoundPage />;
  const Body = GUIDE_BODIES[slug];
  const i = GUIDES.indexOf(g);
  const others = [1, 2, 3].map((n) => `/guides/${GUIDES[(i + n) % GUIDES.length].slug}`);
  return (
    <PageShell>
      <article className="max-w-2xl pt-8">
        <Breadcrumbs items={[["Home", "/"], ["Guides", "/guides"], [g.category]]} />
        <h1 className="display mt-3 text-[38px] font-extrabold sm:text-[52px]">{g.title}</h1>
        <p className="mt-3 text-sm text-muted">
          By <Link to="/about" className="underline underline-offset-4">NoExcuses Badminton</Link> · Updated{" "}
          <time dateTime={g.updated}>{formatDate(g.updated)}</time>
        </p>
        <div className="ne-prose mt-6"><Body /></div>
        {g.faqs && <div className="mt-14"><Faq items={g.faqs} /></div>}
      </article>
      <div className="mt-14"><SignupCta where="guide" /></div>
      <div className="mt-14 max-w-2xl"><RelatedLinks title="More guides" paths={others} /></div>
    </PageShell>
  );
}
