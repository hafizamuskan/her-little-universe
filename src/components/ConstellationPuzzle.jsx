import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

// Heart constellation — 8 stars, must be connected in order 1→2→3...→8
const STARS = [
  { id: 0, x: 0.50, y: 0.32, label: "start" },  // top center
  { id: 1, x: 0.72, y: 0.26, label: "" },
  { id: 2, x: 0.82, y: 0.46, label: "" },
  { id: 3, x: 0.65, y: 0.66, label: "" },
  { id: 4, x: 0.50, y: 0.80, label: "bottom" }, // bottom tip
  { id: 5, x: 0.35, y: 0.66, label: "" },
  { id: 6, x: 0.18, y: 0.46, label: "" },
  { id: 7, x: 0.28, y: 0.26, label: "" },
];
const CORRECT_ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 0]; // close the heart

const BG_STARS = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  x: Math.random(),
  y: Math.random(),
  size: Math.random() > 0.85 ? 2 : 1.2,
  delay: Math.random() * 4,
  dur: 2 + Math.random() * 3,
}));

export default function ConstellationPuzzle({ name, onUnlock }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [connected, setConnected] = useState([]); // array of star ids in order
  const [phase, setPhase] = useState("idle"); // idle | connecting | complete | shooting
  const [hint, setHint] = useState("Connect the stars to form a constellation ✨");
  const [shootingStar, setShootingStar] = useState(false);
  const [dims, setDims] = useState({ w: 500, h: 420 });
  const linesRef = useRef([]);
  const wrapRef = useRef(null);

  useEffect(() => {
    const update = () => {
      if (wrapRef.current) {
        const r = wrapRef.current.getBoundingClientRect();
        setDims({ w: r.width || 500, h: Math.min(r.width * 0.85, 420) });
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const getStarPos = (star) => ({
    x: star.x * dims.w,
    y: star.y * dims.h,
  });

  const nextExpected = CORRECT_ORDER[connected.length];

  const handleStarClick = (starId) => {
    if (phase === "complete" || phase === "shooting") return;

    if (connected.length === 0) {
      // Must start at star 0
      if (starId !== 0) {
        setHint("Start from the top star ⬆");
        shakeStar(starId);
        return;
      }
      setConnected([0]);
      setPhase("connecting");
      setHint("Keep going… connect the next star");
      return;
    }

    if (starId === nextExpected) {
      const next = [...connected, starId];
      setConnected(next);
      drawLine(connected[connected.length - 1], starId);

      if (next.length === CORRECT_ORDER.length) {
        // Puzzle complete
        setPhase("complete");
        setHint("The constellation is complete! 🌟");
        setTimeout(() => triggerShootingStar(), 600);
      } else {
        setHint(`${CORRECT_ORDER.length - next.length} more to go…`);
      }
    } else if (connected.includes(starId) && starId !== 0) {
      setHint("Already connected — keep the pattern going");
    } else {
      setHint("Not quite… follow the heart shape ♡");
      shakeStar(starId);
    }
  };

  const drawLine = (fromId, toId) => {
    linesRef.current.push({ from: fromId, to: toId });
  };

  const shakeStar = (id) => {
    const el = document.getElementById(`star-${id}`);
    if (!el) return;
    gsap.fromTo(el, { x: -5 }, { x: 0, duration: 0.4, ease: "elastic.out(1,0.3)" });
  };

  const triggerShootingStar = () => {
    setShootingStar(true);
    setTimeout(() => {
      setPhase("shooting");
      setTimeout(() => {
        onUnlock();
      }, 1800);
    }, 1200);
  };

  const handleReset = () => {
    setConnected([]);
    setPhase("idle");
    linesRef.current = [];
    setHint("Connect the stars to form a constellation ✨");
    setShootingStar(false);
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background stars */}
      {BG_STARS.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            top: `${s.y * 100}%`,
            left: `${s.x * 100}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "white",
            opacity: 0.12,
            animationName: "twinkle",
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
            animationIterationCount: "infinite",
            animationDirection: "alternate",
            animationTimingFunction: "ease-in-out",
            pointerEvents: "none",
          }}
        />
      ))}

      {/* Shooting star */}
      {shootingStar && (
        <div
          style={{
            position: "absolute",
            top: "15%",
            left: "-10%",
            width: 120,
            height: 2,
            background: "linear-gradient(90deg, transparent, #f5d78e, white)",
            borderRadius: 2,
            opacity: 0,
            animationName: "shootAcross",
            animationDuration: "1.1s",
            animationDelay: "0.2s",
            animationFillMode: "forwards",
            animationTimingFunction: "ease-out",
            transform: "rotate(-20deg)",
            pointerEvents: "none",
            zIndex: 10,
          }}
        />
      )}

      {/* Heading */}
      <div style={{ textAlign: "center", marginBottom: "1rem", position: "relative", zIndex: 2 }}>
        <p
          style={{
            fontFamily: "'Dancing Script', cursive",
            color: "rgba(255,200,230,0.75)",
            fontSize: "0.85rem",
            letterSpacing: "0.08em",
            marginBottom: "0.4rem",
          }}
        >
          {name ? `${name}'s universe is waiting…` : "Her universe is waiting…"}
        </p>
        <h2
          className="section-title"
          style={{ fontSize: "clamp(1.2rem, 4vw, 1.6rem)", marginBottom: "0.2rem" }}
        >
          The Heart Constellation
        </h2>
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: "0.78rem",
            color: "rgba(200,168,232,0.6)",
            letterSpacing: "0.06em",
          }}
        >
          Connect all 8 stars in order to unlock her garden
        </p>
      </div>

      {/* Canvas area */}
      <div
        ref={wrapRef}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 500,
          height: dims.h,
          zIndex: 2,
        }}
      >
        {/* SVG lines layer */}
        <svg
          style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible" }}
          width={dims.w}
          height={dims.h}
        >
          <defs>
            <filter id="glow-line">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Completed lines */}
          {linesRef.current.map((line, i) => {
            const from = getStarPos(STARS[line.from]);
            const to = getStarPos(STARS[line.to]);
            return (
              <line
                key={i}
                x1={from.x} y1={from.y}
                x2={to.x} y2={to.y}
                stroke={phase === "complete" ? "#f5d78e" : "rgba(200,168,232,0.7)"}
                strokeWidth={phase === "complete" ? 1.8 : 1.2}
                filter="url(#glow-line)"
                style={{
                  transition: "stroke 0.5s, stroke-width 0.5s",
                }}
              />
            );
          })}

          {/* Dotted guide line to next star */}
          {phase === "connecting" && connected.length > 0 && connected.length < CORRECT_ORDER.length - 1 && (() => {
            const from = getStarPos(STARS[connected[connected.length - 1]]);
            const to = getStarPos(STARS[nextExpected]);
            return (
              <line
                x1={from.x} y1={from.y}
                x2={to.x} y2={to.y}
                stroke="rgba(200,168,232,0.2)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
            );
          })()}
        </svg>

        {/* Stars */}
        {STARS.map((star, i) => {
          const pos = getStarPos(star);
          const isConnected = connected.includes(star.id);
          const isNext = star.id === nextExpected && phase !== "complete";
          const isComplete = phase === "complete";

          return (
            <button
              key={star.id}
              id={`star-${star.id}`}
              onClick={() => handleStarClick(star.id)}
              style={{
                position: "absolute",
                left: pos.x,
                top: pos.y,
                transform: "translate(-50%, -50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
                zIndex: 3,
              }}
            >
              <svg
                width={isNext ? 32 : 24}
                height={isNext ? 32 : 24}
                viewBox="0 0 24 24"
                style={{
                  transition: "all 0.3s",
                  filter: isComplete
                    ? "drop-shadow(0 0 10px rgba(245,215,142,1))"
                    : isConnected
                    ? "drop-shadow(0 0 8px rgba(200,168,232,0.9))"
                    : isNext
                    ? "drop-shadow(0 0 10px rgba(200,168,232,0.6))"
                    : "drop-shadow(0 0 3px rgba(255,255,255,0.4))",
                }}
              >
                {/* 5-point star shape */}
                <polygon
                  points="12,2 14.9,9.5 22.5,9.5 16.5,14.5 18.9,22 12,17.5 5.1,22 7.5,14.5 1.5,9.5 9.1,9.5"
                  fill={
                    isComplete
                      ? "#f5d78e"
                      : isConnected
                      ? "#c8a8e8"
                      : isNext
                      ? "rgba(200,168,232,0.6)"
                      : "rgba(255,255,255,0.25)"
                  }
                  stroke={
                    isComplete
                      ? "rgba(245,215,142,0.6)"
                      : isConnected
                      ? "rgba(200,168,232,0.5)"
                      : "rgba(255,255,255,0.2)"
                  }
                  strokeWidth="0.5"
                  style={{ transition: "fill 0.4s" }}
                />
              </svg>

              {/* Number label */}
              {!isConnected && (
                <span
                  style={{
                    position: "absolute",
                    top: "-16px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "0.6rem",
                    color: isNext ? "rgba(200,168,232,0.8)" : "rgba(255,255,255,0.2)",
                    whiteSpace: "nowrap",
                    pointerEvents: "none",
                    transition: "color 0.3s",
                  }}
                >
                  {i === 0 ? "start ↓" : i + 1}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Hint text */}
      <p
        key={hint}
        style={{
          fontFamily: "'Dancing Script', cursive",
          color:
            phase === "complete"
              ? "rgba(245,215,142,0.95)"
              : "rgba(200,168,232,0.7)",
          fontSize: "1rem",
          textAlign: "center",
          marginTop: "1.2rem",
          letterSpacing: "0.04em",
          zIndex: 2,
          position: "relative",
          animationName: "fadeUp",
          animationDuration: "0.4s",
          animationTimingFunction: "ease-out",
        }}
      >
        {hint}
      </p>

      {/* Reset button */}
      {phase !== "idle" && phase !== "complete" && phase !== "shooting" && (
        <button
          onClick={handleReset}
          style={{
            marginTop: "0.8rem",
            background: "none",
            border: "1px solid rgba(200,168,232,0.2)",
            borderRadius: 50,
            padding: "0.35rem 1.2rem",
            fontFamily: "'Playfair Display', serif",
            fontSize: "0.7rem",
            color: "rgba(200,168,232,0.4)",
            cursor: "pointer",
            letterSpacing: "0.08em",
            zIndex: 2,
            position: "relative",
            transition: "color 0.2s, border-color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "rgba(200,168,232,0.8)";
            e.target.style.borderColor = "rgba(200,168,232,0.4)";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "rgba(200,168,232,0.4)";
            e.target.style.borderColor = "rgba(200,168,232,0.2)";
          }}
        >
          Reset
        </button>
      )}

      {/* Unlock message */}
      {phase === "complete" && (
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: "0.75rem",
            color: "rgba(245,215,142,0.6)",
            marginTop: "0.5rem",
            letterSpacing: "0.1em",
            zIndex: 2,
            position: "relative",
            animationName: "fadeUp",
            animationDuration: "0.6s",
            animationDelay: "0.3s",
            animationFillMode: "both",
          }}
        >
          Opening her universe…
        </p>
      )}

      <style>{`
        @keyframes shootAcross {
          0%   { left: -10%; opacity: 0; }
          10%  { opacity: 1; }
          100% { left: 110%; opacity: 0; }
        }
      `}</style>
    </section>
  );
}
