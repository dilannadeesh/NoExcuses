import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import BrandMark, { Wordmark } from "../BrandMark";
import { FEATURES } from "../../content/features.js";
import { GUIDES } from "../../content/guideMeta.js";
import { isNativeApp } from "../../lib/native";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-5 pt-5">
      <Link to="/" className="flex items-center gap-3" aria-label="NoExcuses Badminton home">
        <BrandMark size={44} />
        <Wordmark className="hidden sm:inline-flex" />
      </Link>
      <nav className="flex items-center gap-1 text-sm font-semibold" aria-label="Main">
        <Link to="/badminton-match-generator" className="hidden rounded-lg px-3 py-2.5 text-muted hover:text-ink sm:block">
          Match generator
        </Link>
        <Link to="/guides" className="rounded-lg px-3 py-2.5 text-muted hover:text-ink">Guides</Link>
        <Link to="/login" className="btn-secondary !h-10 !px-4">Log in</Link>
      </nav>
    </header>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-ink">{title}</h2>
      <ul className="mt-2">
        {links.map(([to, label]) => (
          <li key={to}>
            <Link to={to} className="block py-1.5 text-sm text-muted hover:text-lime">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// On every public page, so each one is a click away from all the others. The
// phone apps have their own navigation and skip it.
export function SiteFooter() {
  if (isNativeApp()) return null;
  return (
    <footer className="mx-auto mt-16 w-full max-w-5xl border-t border-line px-5 pb-10 pt-8">
      <div className="grid gap-8 sm:grid-cols-3">
        <FooterColumn title="Features" links={FEATURES.map((f) => [`/${f.slug}`, f.nav])} />
        <FooterColumn title="Guides" links={GUIDES.map((g) => [`/guides/${g.slug}`, g.seoTitle])} />
        <FooterColumn
          title="NoExcuses Badminton"
          links={[
            ["/about", "About"],
            ["/guides", "All guides"],
            ["/support", "Support"],
            ["/privacy", "Privacy"],
            ["/terms", "Terms"],
            ["/signup", "Create free account"],
          ]}
        />
      </div>
      <p className="mt-8 flex items-center gap-2 text-sm text-muted">
        <BrandMark size={28} />
        <span suppressHydrationWarning>© {new Date().getFullYear()} NoExcuses Badminton</span>
      </p>
    </footer>
  );
}

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
        {items.map(([label, to]) => (
          <li key={label} className="flex items-center gap-1">
            {to ? (
              <>
                <Link to={to} className="py-1 hover:text-lime">{label}</Link>
                <ChevronRight size={14} aria-hidden />
              </>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// The visible half of the FAQ. The structured data is built from the same list.
export function Faq({ items, title = "Common questions" }) {
  return (
    <section>
      <h2 className="display text-[30px]">{title}</h2>
      <div className="card mt-5 divide-y divide-line">
        {items.map((f, i) => (
          <details key={f.q} open={i === 0} className="group px-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronRight size={18} className="shrink-0 text-muted transition group-open:rotate-90" aria-hidden />
            </summary>
            <p className="pb-5 text-[15px] leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function PageShell({ children }) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl px-5">{children}</main>
      <SiteFooter />
    </div>
  );
}
