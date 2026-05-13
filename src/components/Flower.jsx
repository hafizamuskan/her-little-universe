import { useRef, useState } from "react";
import { gsap } from "gsap";

const COLOR_MAP = {
  pink:    { petal: "#ffb6c8", center: "#ff7aa2", glow: "rgba(255,122,162,0.7)" },
  white:   { petal: "#fdf4ec", center: "#e8d5c4", glow: "rgba(253,244,236,0.6)" },
  yellow:  { petal: "#f5d78e", center: "#e6a817", glow: "rgba(245,215,142,0.7)" },
  lavender:{ petal: "#c8a8e8", center: "#9b6fd4", glow: "rgba(200,168,232,0.7)" },
  gold:    { petal: "#f5d78e", center: "#e6a817", glow: "rgba(245,215,142,0.9)" },
};

export default function Flower({ data, isBloomed, isActive, onClick, style }) {
  const petalsRef = useRef([]);
  const [bloomed, setBloomed] = useState(isBloomed);
  const colors = COLOR_MAP[data.color] || COLOR_MAP.pink;

  const handleClick = () => {
    if (!bloomed) {
      setBloomed(true);
      petalsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { scale: 0.15, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, delay: i * 0.06, ease: "back.out(1.8)" }
        );
      });
    }
    onClick(data);
  };

  const petalAngles = [0, 60, 120, 180, 240, 300];

  return (
    <button
      onClick={handleClick}
      title={data.secret ? undefined : `From ${data.from}`}
      style={{
        position: "absolute",
        background: "none",
        border: "none",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        padding: 8,
        ...style,
      }}
    >
      {/* Name tag */}
      {!data.secret && (
        <span
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "0.7rem",
            color: "rgba(255,200,225,0.65)",
            whiteSpace: "nowrap",
            pointerEvents: "none",
            marginBottom: 2,
          }}
        >
          {data.from}
        </span>
      )}

      <svg
        width={data.secret ? 28 : 52}
        height={data.secret ? 28 : 52}
        viewBox="-26 -26 52 52"
        style={{
          filter: `drop-shadow(0 0 ${bloomed ? 12 : 4}px ${colors.glow})`,
          transition: "filter 0.4s",
          overflow: "visible",
        }}
      >
        {petalAngles.map((angle, i) => (
          <ellipse
            key={i}
            ref={(el) => (petalsRef.current[i] = el)}
            cx={Math.cos((angle * Math.PI) / 180) * 10}
            cy={Math.sin((angle * Math.PI) / 180) * 10}
            rx={7}
            ry={4}
            fill={colors.petal}
            opacity={bloomed ? 1 : 0.2}
            transform={`rotate(${angle}, ${Math.cos((angle * Math.PI) / 180) * 10}, ${Math.sin((angle * Math.PI) / 180) * 10})`}
            style={{ transformOrigin: "center", transition: bloomed ? "none" : "opacity 0.3s" }}
          />
        ))}
        {/* Stem */}
        {!data.secret && (
          <line x1="0" y1="10" x2="0" y2="22" stroke={colors.petal} strokeWidth="1.5" opacity="0.4" />
        )}
        {/* Center */}
        <circle cx="0" cy="0" r="6" fill={colors.center} />
        <circle cx="0" cy="0" r="3" fill="rgba(255,255,255,0.4)" />
      </svg>
    </button>
  );
}
