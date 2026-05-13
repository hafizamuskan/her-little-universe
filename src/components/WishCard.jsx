import { AnimatePresence, motion } from "framer-motion";
import { useTypewriter } from "../hooks/useTypewriter";

export default function WishCard({ wish, onClose }) {
  const displayed = useTypewriter(wish?.wish, 28);

  return (
    <AnimatePresence>
      {wish && (
        <motion.div
          key={wish.id}
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 10 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(10,5,20,0.7)",
            backdropFilter: "blur(4px)",
            padding: "1rem",
          }}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: wish.secret
                ? "rgba(245,215,142,0.08)"
                : "rgba(255,255,255,0.05)",
              border: wish.secret
                ? "1px solid rgba(245,215,142,0.5)"
                : "1px solid rgba(255,180,210,0.25)",
              borderRadius: 24,
              padding: "clamp(1.4rem, 4vw, 2.2rem) clamp(1.4rem, 5vw, 2.4rem)",
              maxWidth: "clamp(280px, 90vw, 420px)",
              width: "100%",
              backdropFilter: "blur(16px)",
              position: "relative",
              textAlign: "center",
            }}
          >
            {wish.secret && (
              <div style={{ fontSize: "clamp(1.5rem, 5vw, 2rem)", marginBottom: "0.8rem" }}>🌟</div>
            )}

            <p
              style={{
                fontFamily: "'Dancing Script', cursive",
                color: wish.secret
                  ? "rgba(245,215,142,0.95)"
                  : "rgba(255,220,235,0.95)",
                fontSize: wish.secret ? "clamp(1.1rem, 3.5vw, 1.3rem)" : "clamp(1rem, 3vw, 1.15rem)",
                lineHeight: 1.85,
                minHeight: "4rem",
              }}
            >
              {displayed}
              <span
                style={{
                  display: "inline-block",
                  width: 2,
                  height: "1em",
                  background: "rgba(255,180,210,0.6)",
                  marginLeft: 2,
                  verticalAlign: "middle",
                  animation: "blink 1s step-end infinite",
                }}
              />
            </p>

            {wish.from && (
              <p
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(0.6rem, 2vw, 0.7rem)",
                  color: "rgba(200,168,232,0.6)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginTop: "1.2rem",
                }}
              >
                — {wish.from}
              </p>
            )}

            <button
              onClick={onClose}
              style={{
                position: "absolute",
                top: "clamp(0.5rem, 2vw, 0.7rem)",
                right: "clamp(0.5rem, 3vw, 1rem)",
                background: "none",
                border: "none",
                color: "rgba(200,160,210,0.5)",
                fontSize: "clamp(1rem, 4vw, 1.2rem)",
                cursor: "pointer",
                lineHeight: 1,
                padding: "0.2rem 0.4rem",
                transition: "color 0.2s",
              }}
            >
              ×
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
