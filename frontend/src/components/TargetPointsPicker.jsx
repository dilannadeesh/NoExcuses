// "Is this game to 21 or 15?" -- used for a group's default, when logging a
// game and when recording a tournament result.
const TARGET_POINTS = [21, 15];

export default function TargetPointsPicker({ value, onChange, label, disabled = false }) {
  return (
    <div className="seg" role="radiogroup" aria-label={label}>
      {TARGET_POINTS.map((t) => (
        <button
          key={t}
          type="button"
          role="radio"
          aria-checked={value === t}
          disabled={disabled}
          onClick={() => onChange(t)}
          className={`seg-item num ${value === t ? "seg-item-active" : ""}`}
        >
          {t} points
        </button>
      ))}
    </div>
  );
}
