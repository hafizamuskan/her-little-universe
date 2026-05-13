import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { lightbulbMemories } from "../data/wishes";

export default function LoveTimeline() {
  const [activeBulb, setActiveBulb] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const positions = isMobile ? [10, 25, 40, 55, 70, 85] : [10, 25, 40, 55, 70, 85];

  return (
    <section
      id="love-timeline"
      style={{
        minHeight: "80vh",
        padding: isMobile ? "3rem 1rem 2rem" : "5rem 1.5rem 4rem",
        position: "relative",
      }}
    >
      <div className="section-title" style={{ color: "rgba(245,215,142,0.9)" }}>
        Love Story Corner
      </div>
      <div className="section-sub">A string of golden moments</div>

      {/* String of lights */}
      <div
        style={{
          position: "relative",
          maxWidth: isMobile ? "100%" : 680,
          margin: isMobile ? "2rem auto 0" : "3rem auto 0",
          height: isMobile ? 160 : 200,
          padding: "0 1rem",
        }}
      >
        {/* Rope */}
        <div
          style={{
            position: "absolute",
            top: isMobile ? 16 : 20,
            left: "5%",
            right: "5%",
            height: 2,
            background: "rgba(245,215,142,0.2)",
            borderRadius: 1,
          }}
        />

        {/* Bulbs */}
        {lightbulbMemories.map((mem, i) => (
          <div
            key={mem.id}
            style={{
              position: "absolute",
              top: 0,
              left: `${positions[i]}%`,
              transform: "translateX(-50%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0,
            }}
          >
            {/* Wire */}
            <div style={{ width: 1, height: isMobile ? 12 : 16, background: "rgba(245,215,142,0.3)" }} />

            {/* Bulb */}
            <button
              onClick={() => setActiveBulb(activeBulb?.id === mem.id ? null : mem)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <svg
                width={isMobile ? "20" : "28"}
                height={isMobile ? "26" : "36"}
                viewBox="0 0 28 36"
                style={{
                  filter:
                    activeBulb?.id === mem.id
                      ? "drop-shadow(0 0 16px rgba(245,215,142,1))"
                      : "drop-shadow(0 0 4px rgba(245,215,142,0.3))",
                  transition: "filter 0.3s",
                }}
              >
                <ellipse
                  cx="14"
                  cy="14"
                  rx="11"
                  ry="12"
                  fill={activeBulb?.id === mem.id ? "#f5d78e" : "rgba(245,215,142,0.25)"}
                  stroke="rgba(245,215,142,0.6)"
                  strokeWidth="1"
                  style={{ transition: "fill 0.3s" }}
                />
                <rect x="10" y="25" width="8" height="5" rx="2" fill="rgba(245,215,142,0.4)" />
                <rect x="11" y="29" width="6" height="3" rx="1" fill="rgba(245,215,142,0.5)" />
              </svg>
            </button>

            {/* Year label */}
            <span
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: isMobile ? "0.5rem" : "0.6rem",
                color: "rgba(245,215,142,0.5)",
                marginTop: isMobile ? 3 : 6,
                whiteSpace: "nowrap",
              }}
            >
              {mem.year}
            </span>
          </div>
        ))}
      </div>

      {/* Polaroid card */}
      <div style={{ maxWidth: isMobile ? "100%" : 400, margin: "0 auto", minHeight: 160, padding: isMobile ? "0 1rem" : "0" }}>
        <AnimatePresence mode="wait">
          {activeBulb && (
            <motion.div
              key={activeBulb.id}
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{
                background: "rgba(253,244,236,0.06)",
                border: "1px solid rgba(245,215,142,0.2)",
                borderRadius: 16,
                padding: "clamp(1rem, 3vw, 1.5rem)",
                textAlign: "center",
                backdropFilter: "blur(10px)",
              }}
            >
              <img src={activeBulb.photo} alt="memory" style={{ width: "100%", borderRadius: 10, objectFit: "cover", aspectRatio: "4/3", objectPosition: activeBulb.photoPosition || "center" }} />
              <p
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  color: "rgba(245,215,142,0.9)",
                  fontSize: "clamp(0.95rem, 3vw, 1.1rem)",
                  lineHeight: 1.75,
                }}
              >
                {activeBulb.note}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!activeBulb && (
        <p
          style={{
            textAlign: "center",
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: "clamp(0.7rem, 2.5vw, 0.8rem)",
            color: "rgba(245,215,142,0.3)",
            marginTop: "1rem",
          }}
        >
          Click a bulb to light it up ✨
        </p>
      )}
    </section>
  );
}
