"use client";

import { useEffect, useState } from "react";

type ConfettiPiece = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
  size: number;
};

const COLORS = ["#f6d7a7", "#e8a0bf", "#f4c7c3", "#fff4e0", "#c9a227", "#f28b82"];

const BALLOONS = [
  { left: "8%", color: "#e8a0bf", delay: "0s", duration: "7s" },
  { left: "18%", color: "#f6d7a7", delay: "1.2s", duration: "8s" },
  { left: "78%", color: "#f4c7c3", delay: "0.4s", duration: "6.5s" },
  { left: "88%", color: "#c9a227", delay: "1.8s", duration: "7.5s" },
];

function makeConfetti(count: number): ConfettiPiece[] {
  return Array.from({ length: count }, (_, index) => ({
    id: Date.now() + index,
    left: Math.random() * 100,
    delay: Math.random() * 0.6,
    duration: 2.8 + Math.random() * 2.2,
    color: COLORS[index % COLORS.length],
    size: 6 + Math.random() * 8,
  }));
}

export default function BirthdayWish() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [wishOpen, setWishOpen] = useState(false);

  useEffect(() => {
    setConfetti(makeConfetti(36));
  }, []);

  function celebrate() {
    setCandlesLit(false);
    setWishOpen(true);
    setConfetti(makeConfetti(48));
  }

  function relight() {
    setCandlesLit(true);
    setWishOpen(false);
  }

  return (
    <div className="relative min-h-screen flex-1 overflow-hidden bg-[#1a1020] text-[#fff8ef]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(232,160,191,0.35),_transparent_42%),radial-gradient(circle_at_bottom,_rgba(201,162,39,0.22),_transparent_40%)]" />

      {BALLOONS.map((balloon) => (
        <div
          key={balloon.left}
          className="pointer-events-none absolute bottom-[-40px] hidden sm:block"
          style={{
            left: balloon.left,
            animation: `float-up ${balloon.duration} ease-in-out ${balloon.delay} infinite`,
          }}
        >
          <div
            className="h-16 w-12 rounded-full"
            style={{
              background: balloon.color,
              animation: "sway 3.2s ease-in-out infinite",
            }}
          />
          <div className="mx-auto h-16 w-px bg-white/40" />
        </div>
      ))}

      {confetti.map((piece) => (
        <span
          key={piece.id}
          className="pointer-events-none absolute top-0 rounded-sm"
          style={{
            left: `${piece.left}%`,
            width: piece.size,
            height: piece.size * 1.6,
            background: piece.color,
            animation: `confetti-fall ${piece.duration}s linear ${piece.delay}s forwards`,
          }}
        />
      ))}

      <main className="relative z-10 mx-auto flex min-h-full max-w-2xl flex-col items-center justify-center px-6 py-16 text-center">
        <p className="text-xs tracking-[0.35em] text-[#f6d7a7] uppercase">
          For Garima
        </p>
        <h1
          className="mt-4 text-6xl leading-none text-[#fff8ef] sm:text-7xl"
          style={{ fontFamily: "var(--font-display), Georgia, serif" }}
        >
          Happy Birthday
        </h1>
        <p
          className="mt-3 text-4xl text-[#f6d7a7] sm:text-5xl"
          style={{ fontFamily: "var(--font-display), Georgia, serif" }}
        >
          Garima
        </p>

        <div
          className="mt-10 rounded-[2rem] border border-white/10 bg-white/8 px-8 py-8 backdrop-blur-md"
          style={{ animation: "glow-pulse 4s ease-in-out infinite" }}
        >
          <div className="mb-6 flex items-end justify-center gap-3" aria-hidden>
            {[0, 1, 2, 3, 4].map((candle) => (
              <div key={candle} className="flex flex-col items-center">
                <div
                  className="mb-1 h-4 w-3 rounded-full bg-amber-300"
                  style={{
                    opacity: candlesLit ? 1 : 0,
                    animation: candlesLit
                      ? `flicker ${1.1 + candle * 0.15}s ease-in-out infinite`
                      : undefined,
                    boxShadow: candlesLit ? "0 0 12px #f6d7a7" : "none",
                    transition: "opacity 0.4s ease",
                  }}
                />
                <div className="h-10 w-2 rounded-sm bg-[#f4c7c3]" />
              </div>
            ))}
          </div>
          <div className="mx-auto h-8 w-40 rounded-t-full bg-[#e8a0bf]" />
          <div className="mx-auto h-6 w-48 rounded-b-2xl bg-[#c96b8a]" />

          <p className="mt-8 max-w-md text-lg leading-8 text-[#fff4e8]">
            May this year feel as warm as the light you leave in a room. May
            the days ahead be kind, the laughter easy, and every quiet wish
            you carry find its way home.
          </p>
          <p className="mt-4 text-[#f6d7a7]">
            Here is to another year of you — bright, gentle, and completely
            unforgettable.
          </p>

          {wishOpen ? (
            <p className="mt-6 text-sm tracking-wide text-white/80">
              Wish made. The candles are out, and the year is yours.
            </p>
          ) : null}

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={celebrate}
              className="rounded-full bg-[#f6d7a7] px-6 py-3 text-sm font-medium text-[#1a1020] transition hover:bg-[#ffe7c2]"
            >
              Make a wish
            </button>
            <button
              type="button"
              onClick={relight}
              className="rounded-full border border-white/20 px-6 py-3 text-sm text-[#fff8ef] transition hover:bg-white/10"
            >
              Light the candles again
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
