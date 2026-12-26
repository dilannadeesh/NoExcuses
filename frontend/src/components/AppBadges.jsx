import { Smartphone } from "lucide-react";
import { track } from "../lib/analytics";

export const APP_STORE_URL = "https://apps.apple.com/sg/app/noexcuses-badminton/id6823510583";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=noexcusesbadminton.app";

// Store buttons for the website. Text-only on purpose: the official badge
// artwork (Apple Marketing Tools / Google Play badge generator) can replace
// either one as-is; hand-drawing the store logos isn't allowed.
const BADGE =
  "inline-flex h-[52px] items-center gap-2.5 rounded-xl border border-white/30 bg-black px-4 text-white transition hover:border-lime/60";

export default function AppBadges({ className = "", where = "hero" }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("app_store_click", { where })}
        className={BADGE}
        aria-label="Download NoExcuses Badminton on the App Store"
      >
        <Smartphone size={22} aria-hidden />
        <span className="flex flex-col text-left leading-none">
          <span className="text-[10px] font-medium tracking-wide">Download on the</span>
          <span className="mt-1 text-[19px] font-semibold tracking-tight">App Store</span>
        </span>
      </a>

      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("play_store_click", { where })}
        className={BADGE}
        aria-label="Get NoExcuses Badminton on Google Play"
      >
        <Smartphone size={22} aria-hidden />
        <span className="flex flex-col text-left leading-none">
          <span className="text-[10px] font-medium tracking-wide">Get it on</span>
          <span className="mt-1 text-[19px] font-semibold tracking-tight">Google Play</span>
        </span>
      </a>
    </div>
  );
}
