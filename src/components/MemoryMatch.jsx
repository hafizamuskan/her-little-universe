import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// 8 pairs = 16 cards
const CARD_SYMBOLS = ["🌙", "⭐", "🌸", "💗", "🌿", "☁️", "🕊️", "🌷"];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDeck() {
  return shuffle(
    CARD_SYMBOLS.flatMap((sym, i) => [
      { id: i * 2,     sym, pair: i },
      { id: i * 2 + 1, sym, pair: i },
    ])
  );
}

export default function MemoryMatch({ onComplete }) {
  const [deck, setDeck] = useState(buildDeck);
  const [flipped, setFlipped] = useState([]);   // indices currently face-up (max 2)
  const [matched, setMatched] = useState(new Set());
  const [locked, setLocked] = useState(false);
  const [moves, setMoves] = useState(0);
  const [complete, setComplete] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (matched.size === CARD_SYMBOLS.length) {
      setComplete(true);
      setTimeout(() => onComplete?.(), 1800);
    }
  }, [matched]);

  const flip = (idx) => {
    if (locked) return;
    if (flipped.includes(idx)) return;
    if (matched.has(deck[idx].pair)) return;

    const next = [...flipped, idx];
    setFlipped(next);

    if (next.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const [a, b] = next;
      if (deck[a].pair === deck[b].pair) {
        setMatched((prev) => new Set([...prev, deck[a].pair]));
        setFlipped([]);
        setLocked(false);
      } else {
        timerRef.current = setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 900);
      }
    }
  };

  const reset = () => {
    clearTimeout(timerRef.current);
    setDeck(buildDeck());
    setFlipped([]);
    setMatched(new Set());
    setLocked(false);
    setMoves(0);
    setComplete(false);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1rem",
        padding: "1.5rem 1rem",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center" }}>
        <p
          style={{
            fontFamily: "'Dancing Script', cursive",
            color: "rgba(200,168,232,0.8)",
            fontSize: "1rem",
            marginBottom: "0.2rem",
          }}
        >
          Match the baby memories ✨
        </p>
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "0.68rem",
            color: "rgba(200,160,210,0.45)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          {matched.size} of {CARD_SYMBOLS.length} matched · {moves} moves
        </p>
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "0.55rem",
          maxWidth: 340,
          width: "100%",
        }}
      >
        {deck.map((card, idx) => {
          const isFaceUp = flipped.includes(idx) || matched.has(card.pair);
          const isMatched = matched.has(card.pair);

          return (
            <motion.button
              key={card.id}
              onClick={() => flip(idx)}
              whileTap={{ scale: 0.94 }}
              style={{
                aspectRatio: "1",
                borderRadius: 12,
                border: isMatched
                  ? "1px solid rgba(200,168,232,0.4)"
                  : isFaceUp
                  ? "1px solid rgba(255,182,200,0.4)"
                  : "1px solid rgba(255,255,255,0.1)",
                background: isMatched
                  ? "rgba(200,168,232,0.12)"
                  : isFaceUp
                  ? "rgba(255,182,200,0.1)"
                  : "rgba(255,255,255,0.04)",
                cursor: isMatched ? "default" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: isFaceUp ? "1.5rem" : "0",
                transition: "all 0.3s",
                position: "relative",
                overflow: "hidden",
                backdropFilter: "blur(4px)",
              }}
            >
              {/* Card back pattern */}
              {!isFaceUp && (
                <svg
                  width="20" height="20" viewBox="0 0 20 20"
                  style={{ position: "absolute", opacity: 0.15 }}
                >
                  <circle cx="10" cy="10" r="8" fill="none" stroke="#c8a8e8" strokeWidth="1"/>
                  <circle cx="10" cy="10" r="3" fill="#c8a8e8"/>
                </svg>
              )}

              {isFaceUp && (
                <motion.span
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  style={{ lineHeight: 1 }}
                >
                  {card.sym}
                </motion.span>
              )}

              {/* Matched glow overlay */}
              {isMatched && (
                <motion.div
                  initial={{ opacity: 0.6 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(200,168,232,0.25)",
                    borderRadius: 12,
                    pointerEvents: "none",
                  }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Complete message */}
      <AnimatePresence>
        {complete && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ textAlign: "center" }}
          >
            <p
              style={{
                fontFamily: "'Dancing Script', cursive",
                color: "rgba(245,215,142,0.95)",
                fontSize: "1.1rem",
                marginBottom: "0.3rem",
              }}
            >
              Every memory found 🌙
            </p>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: "0.72rem",
                color: "rgba(200,168,232,0.55)",
                letterSpacing: "0.08em",
              }}
            >
              The jar is opening…
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reset */}
      {!complete && (
        <button
          onClick={reset}
          style={{
            background: "none",
            border: "1px solid rgba(200,168,232,0.2)",
            borderRadius: 50,
            padding: "0.32rem 1.1rem",
            fontFamily: "'Playfair Display', serif",
            fontSize: "0.68rem",
            color: "rgba(200,168,232,0.4)",
            cursor: "pointer",
            letterSpacing: "0.08em",
            transition: "all 0.2s",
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
          Shuffle & restart
        </button>
      )}
    </div>
  );
}
