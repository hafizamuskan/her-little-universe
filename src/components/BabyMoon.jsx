import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { babyNotes } from "../data/wishes";
import MemoryMatch from "./MemoryMatch";

export default function BabyMoon() {
  const [openNote, setOpenNote] = useState(null);
  const [jarUnlocked, setJarUnlocked] = useState(false);
  const [isMobile] = useState(window.innerWidth <= 768);

  return (
    <section
      id="baby-moon"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isMobile ? "2rem 1rem" : "4rem 1.5rem",
        position: "relative",
      }}
    >
      <div className="section-title">Little Star</div>
      <div className="section-sub">The baby moon section</div>

      {/* Moon */}
      <div style={{ marginBottom: isMobile ? "1rem" : "1.5rem" }}>
        <svg
          width={isMobile ? "60" : "80"} height={isMobile ? "60" : "80"} viewBox="0 0 90 90"
          style={{
            animationName: "moonRock",
            animationDuration: "4s",
            animationIterationCount: "infinite",
            animationTimingFunction: "ease-in-out",
            filter: "drop-shadow(0 0 20px rgba(245,215,142,0.55))",
          }}
        >
          <circle cx="45" cy="45" r="38" fill="#f5d78e" opacity=".9"/>
          <circle cx="62" cy="30" r="34" fill="#1a1535"/>
        </svg>
      </div>

      <AnimatePresence mode="wait">
        {!jarUnlocked ? (
          <motion.div
            key="puzzle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            style={{
              width: "100%",
              maxWidth: isMobile ? "95%" : 380,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(200,168,232,0.15)",
              borderRadius: 20,
              overflow: "hidden",
              backdropFilter: "blur(8px)",
            }}
          >
            <div style={{ padding: "clamp(0.8rem, 3vw, 1rem) clamp(0.8rem, 3vw, 1rem) 0", textAlign: "center" }}>
              <p style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: "clamp(0.65rem, 2.5vw, 0.75rem)",
                color: "rgba(200,168,232,0.5)",
                letterSpacing: "0.08em",
              }}>
                The jar is sealed with memories — match them all to open it
              </p>
            </div>
            <MemoryMatch onComplete={() => setJarUnlocked(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="jar"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: isMobile ? "0.8rem" : "1.2rem",
            }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{
                fontFamily: "'Dancing Script', cursive",
                color: "rgba(245,215,142,0.75)",
                fontSize: "clamp(0.8rem, 2.5vw, 0.9rem)",
                marginBottom: isMobile ? "0.2rem" : "0.5rem",
                letterSpacing: "0.05em",
              }}
            >
              The jar is open ✨ Tap a note inside
            </motion.p>

            {/* Glass Jar — mobile uses smaller viewBox-scaled version */}
            <div style={{
              position: "relative",
              width: isMobile ? 140 : 180,
              height: isMobile ? 170 : 220,
            }}>
              <svg
                width={isMobile ? 140 : 180}
                height={isMobile ? 170 : 220}
                viewBox="0 0 180 220"
              >
                <path
                  d="M 35 50 Q 20 55 18 100 L 18 185 Q 18 200 35 202 L 145 202 Q 162 200 162 185 L 162 100 Q 160 55 145 50 Z"
                  fill="rgba(255,255,255,0.04)"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="1.5"
                />
                <rect x="45" y="30" width="90" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1"/>
                <rect x="38" y="20" width="104" height="14" rx="4" fill="rgba(200,168,232,0.25)" stroke="rgba(200,168,232,0.4)" strokeWidth="1"/>
                <line x1="32" y1="70" x2="28" y2="180" stroke="rgba(255,255,255,0.07)" strokeWidth="3"/>

                {/* Notes rendered inside SVG so they scale with the jar */}
                {babyNotes.map((note, i) => {
                  const svgPositions = [
                    { x: 44, y: 90 },
                    { x: 94, y: 115 },
                    { x: 40, y: 138 },
                    { x: 88, y: 154 },
                    { x: 54, y: 170 },
                  ];
                  const pos = svgPositions[i];
                  return (
                    <g
                      key={note.id}
                      transform={`translate(${pos.x}, ${pos.y}) rotate(${-15 + i * 7})`}
                      onClick={() => setOpenNote(note)}
                      style={{ cursor: "pointer" }}
                    >
                      <rect
                        x="-16" y="-13"
                        width="32" height="26"
                        rx="3"
                        fill="rgba(253,244,236,0.88)"
                        filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))"
                      />
                      {/* Fold line on note */}
                      <line x1="-16" y1="-3" x2="16" y2="-3" stroke="rgba(155,112,128,0.2)" strokeWidth="0.8"/>
                    </g>
                  );
                })}
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Note Card Modal */}
      <AnimatePresence>
        {openNote && (
          <motion.div
            key="notecard"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={() => setOpenNote(null)}
            style={{
              position: "fixed", inset: 0, zIndex: 200,
              display: "flex", alignItems: "center", justifyContent: "center",
              background: "rgba(10,5,20,0.65)",
              backdropFilter: "blur(4px)",
              padding: "1rem",
            }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              style={{
                background: "rgba(253,244,236,0.95)",
                borderRadius: 16,
                padding: "clamp(1.4rem, 5vw, 2rem) clamp(1.4rem, 5vw, 2.2rem)",
                maxWidth: "clamp(280px, 90vw, 340px)", width: "100%",
                textAlign: "center",
              }}
            >
              <img
                src={openNote.photo}
                alt="memory"
                style={{
                  width: "100%",
                  borderRadius: 10,
                  objectFit: "cover",
                  aspectRatio: "4/3",
                  objectPosition: openNote.position || "center",
                  marginBottom: "1rem",
                }}
              />
              <p style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "clamp(1rem, 3vw, 1.15rem)", color: "#4a2a3a",
                lineHeight: 1.75, marginBottom: "0.5rem",
              }}>
                {openNote.caption}
              </p>
              <p style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic", fontSize: "clamp(0.7rem, 2vw, 0.8rem)", color: "#9b7080",
              }}>
                {openNote.note}
              </p>
              <button
                onClick={() => setOpenNote(null)}
                style={{
                  marginTop: "1.2rem", background: "none",
                  border: "1px solid rgba(155,112,128,0.3)",
                  borderRadius: 50, padding: "0.35rem 1.2rem",
                  color: "#9b7080", fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(0.65rem, 2vw, 0.75rem)", cursor: "pointer",
                  minHeight: "36px",
                }}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}