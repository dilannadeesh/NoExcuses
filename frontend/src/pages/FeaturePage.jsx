import { Link } from "react-router-dom";
import { getFeature } from "../content/features.js";
import { getGuide } from "../content/guideMeta.js";
import { Breadcrumbs, Faq, PageShell } from "../components/site/SiteChrome";
import SignupCta from "../components/site/SignupCta";
import MatchGenerator from "../components/site/MatchGenerator";

const labelFor = (path) =>
  path.startsWith("/guides/") ? getGuide(path.slice("/guides/".length)).title : getFeature(path.slice(1)).name;

export function RelatedLinks({ paths, title = "Read next" }) {
  return (
    <section>
      <h2 className="display text-[30px]">{title}</h2>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {paths.map((p) => (
          <li key={p}>
            <Link to={p} className="block py-3.5 font-semibold hover:text-lime">{labelFor(p)}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function FeaturePage({ slug }) {
  const f = getFeature(slug);
  return (
    <PageShell>
      <div className="pt-8">
        <Breadcrumbs items={[["Home", "/"], [f.name]]} />
        <h1 className="display mt-3 max-w-3xl text-[42px] font-extrabold sm:text-[60px]">
          {f.h1[0]} <span className="text-lime">{f.h1[1]}</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{f.lead}</p>
        {!f.tool && <Link to="/signup" className="btn-primary mt-6">Create free account</Link>}
      </div>

      {f.tool && <div className="mt-8"><MatchGenerator /></div>}

      <div className="ne-prose mt-12 max-w-2xl">
        {f.sections.map((s) => (
          <section key={s.h2}>
            <h2>{s.h2}</h2>
            {s.body?.map((p) => <p key={p}>{p}</p>)}
            {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          </section>
        ))}
      </div>

      <div className="mt-14 max-w-2xl"><Faq items={f.faqs} /></div>
      <div className="mt-14"><SignupCta where={f.slug} /></div>
      <div className="mt-14 max-w-2xl"><RelatedLinks paths={f.related} /></div>
    </PageShell>
  );
}
