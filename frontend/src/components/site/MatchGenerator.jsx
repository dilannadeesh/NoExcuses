import { useState } from "react";
import { Minus, Plus, RefreshCw, Send } from "lucide-react";
import { generateSchedule, maxCourts, playersPerMatch } from "../../lib/scheduler.js";
import { textForLink, whatsappUrl } from "../../lib/scheduleText.js";
import { track } from "../../lib/analytics";

const EXAMPLE = ["Maya", "Leo", "Noor", "Sam", "Priya", "Wei", "Hana", "Raj", "Mei", "Tom"];
const MAX_PLAYERS = 40;
const PAGE_LINK = "https://www.noexcusesbadminton.com/badminton-match-generator";

const parseNames = (text) => text.split(/[\n,]+/).map((n) => n.trim().slice(0, 40)).filter(Boolean);
const minutes = (m) => (m === 0 ? "Start" : `+${m} min`);

function build(names, mode, courts, seed) {
  // Two people can share a name, so players are told apart by position.
  const players = names.map((name, id) => ({ id, name }));
  return { names, plan: generateSchedule({ players, mode, courts, seed }) };
}

function Stepper({ value, max, onChange }) {
  const button = "grid h-11 w-11 place-items-center rounded-xl border border-line bg-raised disabled:opacity-40";
  return (
    <div className="flex items-center gap-3">
      <button type="button" className={button} aria-label="Fewer courts" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <Minus size={18} />
      </button>
      <output className="num w-8 text-center text-xl font-semibold" aria-label="Courts">{value}</output>
      <button type="button" className={button} aria-label="More courts" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Plus size={18} />
      </button>
    </div>
  );
}

// The app's own planner, open to anyone. Names never leave the browser.
export default function MatchGenerator() {
  const [text, setText] = useState(EXAMPLE.join("\n"));
  const [mode, setMode] = useState("doubles");
  const [courts, setCourts] = useState(2);
  const [seed, setSeed] = useState(1);
  const [error, setError] = useState("");
  const [result, setResult] = useState(() => ({ ...build(EXAMPLE, "doubles", 2, 1), example: true }));

  const names = parseNames(text);
  const courtLimit = Math.max(1, maxCourts(Math.min(names.length, MAX_PLAYERS), mode));
  const courtsNow = Math.min(courts, courtLimit);

  const generate = (nextSeed) => {
    const need = playersPerMatch(mode);
    if (names.length < need) return setError(`Add at least ${need} players for ${mode}.`);
    if (names.length > MAX_PLAYERS) return setError(`That's ${names.length} players. The most this page can plan for is ${MAX_PLAYERS}.`);
    setError("");
    setSeed(nextSeed);
    setResult(build(names, mode, courtsNow, nextSeed));
    track("free_generator_used", { mode, courts: courtsNow, players: names.length });
  };

  const { plan } = result;
  const nameOf = (id) => result.names[id];
  const team = (ids) => ids.map(nameOf).join(" & ");
  const games = result.names.map((_, id) => plan.perPlayer[id].games);
  const least = Math.min(...games);
  const most = Math.max(...games);

  const share = () => {
    const { text: message } = textForLink({
      title: "Tonight's games",
      subtitle: `${result.names.length} players · ${plan.courtsUsed} ${plan.courtsUsed === 1 ? "court" : "courts"}`,
      rounds: plan.rounds,
      nameOf,
      timeOf: minutes,
      link: PAGE_LINK,
    });
    track("free_generator_shared", { method: "whatsapp" });
    window.open(whatsappUrl(message), "_blank", "noopener");
  };

  return (
    <div className="grid items-start gap-5 md:grid-cols-[320px_1fr]">
      <form
        className="card space-y-5 p-5"
        onSubmit={(e) => {
          e.preventDefault();
          generate(seed);
        }}
      >
        <div>
          <label htmlFor="players" className="label">Players, one per line ({names.length})</label>
          <textarea
            id="players"
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="input !h-auto py-3 leading-relaxed"
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        <div>
          <span className="label">Match type</span>
          <div className="seg">
            {["doubles", "singles"].map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
                className={`seg-item capitalize ${mode === m ? "seg-item-active" : ""}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className="label">Courts</span>
          <Stepper value={courtsNow} max={courtLimit} onChange={setCourts} />
        </div>
        {error && <p role="alert" className="text-sm font-medium text-loss">{error}</p>}
        <button type="submit" className="btn-primary w-full">Generate matches</button>
      </form>

      <div aria-live="polite">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[15px]">
            <strong>{result.example ? "Example: " : ""}{result.names.length} players, {plan.courtsUsed} {plan.courtsUsed === 1 ? "court" : "courts"}.</strong>{" "}
            <span className="text-muted">{least === most ? `${least}` : `${least}–${most}`} games each.</span>
          </p>
          <div className="flex gap-2">
            <button type="button" className="btn-secondary !h-10 !px-4" onClick={() => generate(seed + 1)}>
              <RefreshCw size={16} aria-hidden /> Reshuffle
            </button>
            <button type="button" className="btn-secondary !h-10 !px-4" onClick={share}>
              <Send size={16} aria-hidden /> WhatsApp
            </button>
          </div>
        </div>
        <ol className="mt-4 grid gap-3 lg:grid-cols-2">
          {plan.rounds.map((r) => (
            <li key={r.index} className="card p-4">
              <p className="flex justify-between text-sm">
                <strong>Round {r.index}</strong>
                <span className="num text-muted">{minutes(r.startMinute)}</span>
              </p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {r.matches.map((m) => (
                  <li key={m.court} className="break-words">
                    <span className="text-muted">Court {m.court}: </span>
                    {team(m.a)} <span className="text-lime">vs</span> {team(m.b)}
                  </li>
                ))}
              </ul>
              {r.sitting.length > 0 && <p className="mt-2 break-words text-xs text-muted">Resting: {r.sitting.map(nameOf).join(", ")}</p>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
