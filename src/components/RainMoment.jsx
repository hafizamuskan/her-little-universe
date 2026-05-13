import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTypewriter } from "../hooks/useTypewriter";

function RainDrops() {
  const drops = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    dur: 0.7 + Math.random() * 0.8,
    opacity: 0.15 + Math.random() * 0.35,
    height: 10 + Math.random() * 16,
  }));

  return (
    <>
      {drops.map((d) => (
        <div
          key={d.id}
          style={{
            position: "absolute",
            left: `${d.left}%`,
            top: "-20px",
            width: 1,
            height: d.height,
            background: "rgba(200,168,232,0.6)",
            opacity: d.opacity,
            animationName: "rainFall",
            animationDuration: `${d.dur}s`,
            animationDelay: `${d.delay}s`,
            animationIterationCount: "infinite",
            animationTimingFunction: "linear",
          }}
        />
      ))}
    </>
  );
}

export default function RainMoment() {
  const [isRaining, setIsRaining] = useState(false);
  const timerRef = useRef(null);
  const text = isRaining ? "You are loved more than you realize." : "";
  const displayed = useTypewriter(text, 55);

  const trigger = () => {
    setIsRaining(true);
    timerRef.current = setTimeout(() => setIsRaining(false), 6000);
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <>
      {/* Trigger button */}
      <div style={{ textAlign: "center", padding: "2rem 0 0.5rem" }}>
        <button
          onClick={trigger}
          disabled={isRaining}
          style={{
            background: "none",
            border: "1px solid rgba(200,168,232,0.25)",
            borderRadius: 50,
            padding: "clamp(0.45rem, 2vw, 0.55rem) clamp(1rem, 3vw, 1.6rem)",
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: "clamp(0.75rem, 2.5vw, 0.85rem)",
            color: "rgba(200,168,232,0.55)",
            cursor: isRaining ? "default" : "pointer",
            letterSpacing: "0.05em",
            transition: "all 0.3s",
            minHeight: "44px",
          }}
          onMouseEnter={(e) => {
            if (!isRaining) e.target.style.color = "rgba(200,168,232,0.85)";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "rgba(200,168,232,0.55)";
          }}
        >
          Need a moment? 🌧
        </button>
      </div>

      {/* Rain overlay */}
      <AnimatePresence>
        {isRaining && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 250,
              background: "rgba(8,4,18,0.88)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <RainDrops />

            <p
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "clamp(1.3rem, 5vw, 2rem)",
                color: "rgba(200,168,232,0.9)",
                textAlign: "center",
                padding: "0 2rem",
                zIndex: 1,
                letterSpacing: "0.03em",
                lineHeight: 1.6,
                textShadow: "0 0 30px rgba(200,168,232,0.4)",
              }}
            >
              {displayed}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
