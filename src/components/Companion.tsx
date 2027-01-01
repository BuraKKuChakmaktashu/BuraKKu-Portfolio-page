import { useEffect, useState } from "react";
import sheet from "../assets/companion.png";

type Mood = "idle" | "walk" | "talk" | "sleep";

// Frame numbers in companion.png, which was drawn by the project's own code.
const frames: Record<Mood, number[]> = {
  idle: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  walk: [2, 3],
  talk: [4, 5],
  sleep: [6],
};

const lines = [
  "こんにちは! I live on the desktop.",
  "Shall I translate that Japanese text for you?",
  "I wrote a new plugin. May I add it?",
];

export default function Companion({ paused }: { paused: boolean }) {
  const [mood, setMood] = useState<Mood>("idle");
  const [tick, setTick] = useState(0);
  const [line, setLine] = useState(0);
  const [spot, setSpot] = useState(50);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setTick((t) => t + 1), 260);
    return () => clearInterval(timer);
  }, [paused]);

  // Walking and talking end by themselves; sleep lasts until she is woken.
  useEffect(() => {
    if (mood !== "walk" && mood !== "talk") return;
    const timer = setTimeout(() => setMood("idle"), mood === "walk" ? 2000 : 4500);
    return () => clearTimeout(timer);
  }, [mood, line, spot]);

  const talk = () => {
    setLine((l) => (l + 1) % lines.length);
    setMood("talk");
  };
  const walk = () => {
    setSpot((s) => (s >= 72 ? 28 : s + 22));
    setMood("walk");
  };

  const frame = frames[mood][tick % frames[mood].length];

  return (
    <div className="desk">
      <div className="desk-screen">
        <div className="pet" style={{ left: `${spot}%` }}>
          <p className="bubble" role="status" data-open={mood === "talk" || mood === "sleep"}>
            {mood === "sleep" ? "Zzz" : mood === "talk" ? lines[line] : ""}
          </p>
          <button
            type="button"
            className="pet-body"
            aria-label="Talk to the companion"
            onClick={talk}
            style={{
              backgroundImage: `url(${sheet})`,
              backgroundPosition: `${(frame / 6) * 100}% 0`,
            }}
          />
        </div>
      </div>
      <div className="desk-bar">
        <button type="button" onClick={talk}>Talk</button>
        <button type="button" onClick={walk}>Walk</button>
        <button type="button" onClick={() => setMood(mood === "sleep" ? "idle" : "sleep")}>
          {mood === "sleep" ? "Wake up" : "Sleep"}
        </button>
        <span>Small demo with scripted lines</span>
      </div>
    </div>
  );
}
