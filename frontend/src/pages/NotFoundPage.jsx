import { Link } from "react-router-dom";
import { PageShell } from "../components/site/SiteChrome";

export default function NotFoundPage() {
  return (
    <PageShell>
      <div className="max-w-xl pt-16">
        <h1 className="display text-[42px] font-extrabold sm:text-[60px]">That one's out.</h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          There's no page at this address. The link may be old or mistyped.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/" className="btn-primary">Go to the home page</Link>
          <Link to="/guides" className="btn-secondary !h-12">Browse the guides</Link>
        </div>
      </div>
    </PageShell>
  );
}
