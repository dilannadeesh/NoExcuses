import { Link } from "react-router-dom";
import AppBadges from "../AppBadges";

export default function SignupCta({ where, title = "Bring your whole group along.", text = "Scores, rankings, fair matches and court fees in one free app." }) {
  return (
    <section className="rounded-2xl border border-lime/25 bg-[linear-gradient(135deg,#123a22_0%,#08120c_70%)] p-6 sm:p-9">
      <h2 className="display max-w-md text-[34px] sm:text-[40px]">{title}</h2>
      <p className="mt-2 text-[15px] text-ink/75">{text}</p>
      <Link to="/signup" className="btn-primary mt-6">Create free account</Link>
      <AppBadges className="mt-5" where={where} />
    </section>
  );
}
