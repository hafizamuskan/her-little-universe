import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

function Stars() {
  const stars = Array.from({ length: 90 }, (_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    delay: Math.random() * 4,
    dur: 2.5 + Math.random() * 3,
    size: Math.random() > 0.8 ? 2.5 : 1.5,
  }));

  return (
    <>
      {stars.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "white",
            opacity: 0.15,
            animationName: "twinkle",
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
            animationIterationCount: "infinite",
            animationDirection: "alternate",
            animationTimingFunction: "ease-in-out",
          }}
        />
      ))}
    </>
  );
}

export default function Opening({ onNameSubmit }) {
  const [name, setName] = useState("");
  const budRef = useRef(null);
  const petalsRef = useRef([]);
  const formRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      budRef.current,
      { scale: 0, opacity: 0, rotation: -120 },
      { scale: 1, opacity: 1, rotation: 0, duration: 1.4, ease: "back.out(1.6)", delay: 0.3 }
    );
    gsap.fromTo(
      formRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, delay: 1.6, ease: "power2.out" }
    );
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    // Bloom petals
    petalsRef.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, delay: i * 0.07, ease: "back.out(2)" }
      );
    });

    // Spawn burst petals
    for (let i = 0; i < 22; i++) {
      const p = document.createElement("div");
      const colors = ["#ffb6c8", "#c8a8e8", "#f5d78e", "#fda4c0"];
      p.style.cssText = `
        position:fixed; left:50%; top:45%;
        width:7px; height:7px;
        border-radius: 50% 0;
        background:${colors[i % colors.length]};
        pointer-events:none; z-index:9998;
        transform:rotate(${Math.random() * 360}deg);
      `;
      document.body.appendChild(p);
      gsap.to(p, {
        x: (Math.random() - 0.5) * 300,
        y: (Math.random() - 0.5) * 300,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",
        onComplete: () => p.remove(),
      });
    }

    setTimeout(() => onNameSubmit(trimmed), 1300);
  };

  const petalAngles = [0, 60, 120, 180, 240, 300];
  const colors = ["#ffb6c8", "#ffb6c8", "#c8a8e8", "#f5d78e", "#c8a8e8", "#ffb6c8"];

  return (
    <section
      id="opening"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "clamp(1rem, 5vw, 2rem)",
      }}
    >
      <Stars />

      <div ref={budRef}>
        <svg width="clamp(90px, 35vw, 130px)" height="clamp(90px, 35vw, 130px)" viewBox="-26 -26 52 52" style={{ overflow: "visible" }}>
          {petalAngles.map((angle, i) => (
            <ellipse
              key={i}
              ref={(el) => (petalsRef.current[i] = el)}
              cx={Math.cos((angle * Math.PI) / 180) * 10}
              cy={Math.sin((angle * Math.PI) / 180) * 10}
              rx={8}
              ry={4.5}
              fill={colors[i]}
              opacity={0.2}
              transform={`rotate(${angle}, ${Math.cos((angle * Math.PI) / 180) * 10}, ${Math.sin((angle * Math.PI) / 180) * 10})`}
              style={{
                filter: "drop-shadow(0 0 6px rgba(255,182,200,0.6))",
              }}
            />
          ))}
          <circle cx="0" cy="0" r="7" fill="#ff7aa2" style={{ filter: "drop-shadow(0 0 10px rgba(255,122,162,0.8))" }} />
          <circle cx="0" cy="0" r="3.5" fill="rgba(255,255,255,0.45)" />
        </svg>
      </div>

      <p
        style={{
          fontFamily: "'Dancing Script', cursive",
          color: "rgba(255,200,220,0.75)",
          fontSize: "clamp(0.85rem, 2.5vw, 1.1rem)",
          textAlign: "center",
          margin: "clamp(0.8rem, 3vw, 1.4rem) 0 0.3rem",
          lineHeight: 1.9,
          opacity: 0,
          animation: "fadeUp 1.2s ease-out 1.8s forwards",
        }}
      >
        In a world full of ordinary things…<br />
        she became everyone's safe place.
      </p>

      <form ref={formRef} onSubmit={handleSubmit} style={{ opacity: 0, marginTop: "clamp(1rem, 3vw, 1.8rem)", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter her name…"
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(1rem, 3vw, 1.1rem)",
            background: "rgba(255,182,200,0.07)",
            border: "1px solid rgba(255,182,200,0.35)",
            borderRadius: 50,
            padding: "0.65rem 1.4rem",
            color: "rgba(255,220,235,0.9)",
            outline: "none",
            textAlign: "center",
            width: "clamp(260px, 90vw, 400px)",
            minHeight: "44px",
            transition: "border-color 0.3s, box-shadow 0.3s",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "rgba(255,182,200,0.7)";
            e.target.style.boxShadow = "0 0 20px rgba(255,182,200,0.2)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "rgba(255,182,200,0.35)";
            e.target.style.boxShadow = "none";
          }}
        />
        <button
          type="submit"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(0.75rem, 2vw, 0.85rem)",
            letterSpacing: "0.12em",
            background: "rgba(255,150,190,0.13)",
            border: "1px solid rgba(255,170,200,0.4)",
            color: "rgba(255,200,220,0.9)",
            padding: "0.65rem clamp(1.2rem, 4vw, 2.4rem)",
            borderRadius: 50,
            cursor: "pointer",
            transition: "all 0.3s",
            minHeight: "44px",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "rgba(255,150,190,0.28)";
            e.target.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "rgba(255,150,190,0.13)";
            e.target.style.transform = "translateY(0)";
          }}
        >
          Enter Her Universe
        </button>
      </form>
    </section>
  );
}
