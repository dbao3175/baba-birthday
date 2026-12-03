import { memo, type CSSProperties } from "react";

// [left%, driftPx, delaySec, durationSec, sizePx, kind]
const CONFETTI: ReadonlyArray<[number, number, number, number, number, "gold" | "peach" | "red" | "star" | "coin"]> = [
  [5, 22, -3, 15, 11, "gold"],
  [13, -18, -9, 19, 13, "star"],
  [21, 26, -6, 17, 10, "peach"],
  [30, -24, -14, 21, 14, "coin"],
  [39, 18, -2, 16, 9, "red"],
  [48, -20, -11, 20, 12, "star"],
  [57, 24, -5, 18, 11, "gold"],
  [66, -16, -13, 19, 10, "peach"],
  [75, 20, -7, 16, 14, "coin"],
  [84, -22, -4, 17, 12, "star"],
  [92, 16, -10, 20, 10, "gold"],
  [18, 14, -16, 22, 9, "red"],
  [62, -26, -15, 23, 9, "gold"],
  [88, -14, -18, 21, 11, "peach"],
];

const SPARKLES: ReadonlyArray<[number, number, number, number]> = [
  [10, 18, 0, 16],
  [86, 15, -1.6, 18],
  [16, 74, -2.8, 14],
  [88, 72, -0.9, 16],
  [52, 10, -2.1, 13],
  [74, 42, -3.2, 15],
  [24, 44, -1.2, 13],
];

const FestiveBackdrop = memo(function FestiveBackdrop() {
  return (
    <div className="festive-backdrop" aria-hidden="true">
      <div className="bg-orb bg-orb-gold" />
      <div className="bg-orb bg-orb-peach" />
      <div className="bg-orb bg-orb-red" />
      <div className="bg-dot-grid" />

      {CONFETTI.map(([left, drift, delay, duration, size, kind], idx) => (
        <span
          key={idx}
          className={`bg-confetti bg-confetti-${kind}`}
          style={
            {
              "--cf-left": `${left}%`,
              "--cf-drift": `${drift}px`,
              "--cf-delay": `${delay}s`,
              "--cf-dur": `${duration}s`,
              "--cf-size": `${size}px`,
            } as CSSProperties
          }
        >
          {kind === "star" ? "✦" : kind === "coin" ? "發" : ""}
        </span>
      ))}

      {SPARKLES.map(([left, top, delay, size], idx) => (
        <span
          key={`sp-${idx}`}
          className="bg-twinkle"
          style={
            {
              left: `${left}%`,
              top: `${top}%`,
              animationDelay: `${delay}s`,
              fontSize: `${size}px`,
            } as CSSProperties
          }
        >
          ✦
        </span>
      ))}
    </div>
  );
});

export default FestiveBackdrop;
