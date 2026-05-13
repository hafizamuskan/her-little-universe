import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

function Confetti({ active }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = Array.from({ length: 80 }, () => ({
      x: canvas.width / 2,
      y: canvas.height * 0.4,
      vx: (Math.random() - 0.5) * 8,
      vy: -6 - Math.random() * 6,
      color: ["#ffb6c8", "#c8a8e8", "#f5d78e", "#fda4c0", "#a8c8a0"][Math.floor(Math.random() * 5)],
      size: 4 + Math.random() * 5,
      gravity: 0.18,
      alpha: 1,
    }));

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= 0.008;
        if (p.alpha > 0) {
          alive++;
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size * 0.6);
        }
      });
      ctx.globalAlpha = 1;
      if (alive > 0) animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animRef.current);
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}

const PETAL_ANGLES = [0, 60, 120, 180, 240, 300];
const PETAL_COLORS = {
  pink:     ["#ffb6c8","#ffb6c8","#c8a8e8","#f5d78e","#c8a8e8","#ffb6c8"],
  lavender: ["#c8a8e8","#c8a8e8","#ffb6c8","#f5d78e","#ffb6c8","#c8a8e8"],
  yellow:   ["#f5d78e","#f5d78e","#ffb6c8","#c8a8e8","#ffb6c8","#f5d78e"],
};
const CENTER_COLORS = { pink: "#ff7aa2", lavender: "#9b6fd4", yellow: "#e6a817" };

const BLOOM_FLOWERS = [
  { color: "pink",     glow: "rgba(255,122,162,0.6)" },
  { color: "lavender", glow: "rgba(155,111,212,0.6)" },
  { color: "yellow",   glow: "rgba(230,168,23,0.6)"  },
  { color: "pink",     glow: "rgba(255,122,162,0.6)" },
  { color: "lavender", glow: "rgba(155,111,212,0.6)" },
  { color: "yellow",   glow: "rgba(230,168,23,0.6)"  },
  { color: "pink",     glow: "rgba(255,122,162,0.6)" },
  { color: "lavender", glow: "rgba(155,111,212,0.6)" },
];

export default function FinalBloom({ name }) {
  const sectionRef = useRef(null);
  const flowerRefs = useRef([]);
  const [bloomed, setBloomed] = useState(false);
  const [showText, setShowText] = useState(false);
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !bloomed) {
          setBloomed(true);
          // Stagger bloom all flowers
          flowerRefs.current.forEach((el, i) => {
            if (!el) return;
            const petals = el.querySelectorAll("ellipse");
            gsap.fromTo(
              petals,
              { scale: 0.1, opacity: 0, transformOrigin: "center" },
              { scale: 1, opacity: 1, duration: 0.5, delay: i * 0.09 + Math.random() * 0.1, ease: "back.out(2)", stagger: 0.04 }
            );
          });
          setTimeout(() => setShowText(true), 1200);
          setTimeout(() => setConfetti(true), 1800);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [bloomed]);

  return (
    <section
      id="final-bloom"
      ref={sectionRef}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "4rem 1.5rem",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      <Confetti active={confetti} />

      <div className="section-title" style={{ fontSize: "1.4rem", marginBottom: "0.3rem" }}>
        Final Bloom
      </div>

      {/* Flower grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "1.2rem",
          maxWidth: 500,
          margin: "2rem auto",
        }}
      >
        {BLOOM_FLOWERS.map((f, i) => (
          <div key={i} ref={(el) => (flowerRefs.current[i] = el)}>
            <svg
              width="54"
              height="54"
              viewBox="-27 -27 54 54"
              style={{
                filter: bloomed ? `drop-shadow(0 0 12px ${f.glow})` : "none",
                transition: "filter 0.5s",
                overflow: "visible",
              }}
            >
              {PETAL_ANGLES.map((angle, pi) => (
                <ellipse
                  key={pi}
                  cx={Math.cos((angle * Math.PI) / 180) * 10}
                  cy={Math.sin((angle * Math.PI) / 180) * 10}
                  rx={7.5}
                  ry={4}
                  fill={PETAL_COLORS[f.color][pi]}
                  opacity={bloomed ? 0.9 : 0.15}
                  transform={`rotate(${angle}, ${Math.cos((angle * Math.PI) / 180) * 10}, ${Math.sin((angle * Math.PI) / 180) * 10})`}
                />
              ))}
              <circle cx="0" cy="0" r="6" fill={CENTER_COLORS[f.color]} />
              <circle cx="0" cy="0" r="3" fill="rgba(255,255,255,0.4)" />
            </svg>
          </div>
        ))}
      </div>

      {/* Floating polaroids */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "1rem",
          maxWidth: 520,
          margin: "0 auto 2.5rem",
        }}
      >
        {/* Floating polaroids */}
<div
  style={{
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "1rem",
    maxWidth: 520,
    margin: "0 auto 2.5rem",
  }}
>
  {[
    { src: "/photos/Final-1.jpeg", pos: "50% 25%" },
    { src: "/photos/Final-2.jpeg", pos: "50% 32%"  },
    { src: "/photos/Final-3.jpeg", pos: "center"  },
    { src: "/photos/Final-4.jpeg", pos: "50% 15%" },
  ].map((photo, i) => (
    <img
      key={i}
      src={photo.src}
      alt="memory"
      style={{
        width: 110,
        borderRadius: 10,
        objectFit: "cover",
        aspectRatio: "4/3",
        objectPosition: photo.pos,
        rotate: `${-4 + i * 3}deg`,
        opacity: bloomed ? 1 : 0,
        transform: bloomed ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${0.8 + i * 0.18}s, transform 0.7s ease ${0.8 + i * 0.18}s`,
        boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
      }}
    />
  ))}
</div>
      </div>

      {/* Final text */}
      <div
        style={{
          opacity: showText ? 1 : 0,
          transform: showText ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 1s ease, transform 1s ease",
        }}
      >
        <p
          style={{
            fontFamily: "'Dancing Script', cursive",
            color: "rgba(255,200,220,0.85)",
            fontSize: "clamp(1.1rem, 4vw, 1.5rem)",
            lineHeight: 1.9,
          }}
        >
          To the woman who makes every life bloom…
          <br />
          <span style={{ color: "rgba(255,182,200,1)", fontSize: "clamp(1.3rem, 5vw, 1.9rem)" }}>
            Happy Birthday{name ? `, ${name}` : ""}. 💖
          </span>
        </p>
      </div>

      {/* Falling petals */}
      {bloomed &&
        Array.from({ length: 18 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: -20,
              left: `${5 + Math.random() * 90}%`,
              width: 7,
              height: 7,
              borderRadius: "50% 0",
              background: ["#ffb6c8", "#c8a8e8", "#f5d78e"][i % 3],
              opacity: 0.7,
              animationName: "petalRain",
              animationDuration: `${3 + Math.random() * 4}s`,
              animationDelay: `${Math.random() * 3}s`,
              animationIterationCount: "infinite",
              animationTimingFunction: "linear",
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          />
        ))}
    </section>
  );
}
