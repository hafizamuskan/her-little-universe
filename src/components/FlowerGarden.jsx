import { useState, useEffect } from "react";
import { wishes } from "../data/wishes";
import Flower from "./Flower";
import WishCard from "./WishCard";

// Desktop positions
const GARDEN_POSITIONS = [
  { top: "12%", left: "8%" },
  { top: "8%",  left: "28%" },
  { top: "15%", left: "50%" },
  { top: "10%", left: "70%" },
  { top: "8%",  left: "86%" },
  { top: "38%", left: "5%" },
  { top: "42%", left: "24%" },
  { top: "35%", left: "44%" },
  { top: "40%", left: "64%" },
  { top: "38%", left: "82%" },
  { top: "65%", left: "15%" },
  { top: "68%", left: "42%" },
  { top: "62%", left: "68%" },
];

// Mobile positions (more vertical, centered)
const GARDEN_POSITIONS_MOBILE = [
  { top: "5%", left: "15%" },
  { top: "8%",  left: "50%" },
  { top: "5%", left: "80%" },
  { top: "22%", left: "8%" },
  { top: "25%", left: "45%" },
  { top: "20%", left: "78%" },
  { top: "38%", left: "25%" },
  { top: "42%", left: "60%" },
  { top: "38%", left: "85%" },
  { top: "55%", left: "12%" },
  { top: "58%", left: "50%" },
  { top: "55%", left: "82%" },
  { top: "72%", left: "45%" },
];

// Desktop voices positions
const VOICES_POSITIONS = [
  { top: "10%", left: "12%" },
  { top: "8%",  left: "35%" },
  { top: "12%", left: "58%" },
  { top: "8%",  left: "78%" },
  { top: "40%", left: "6%" },
  { top: "38%", left: "28%" },
  { top: "42%", left: "52%" },
  { top: "38%", left: "74%" },
  { top: "68%", left: "18%" },
  { top: "65%", left: "45%" },
  { top: "70%", left: "70%" },
  { top: "62%", left: "88%" },
];

// Mobile voices positions
const VOICES_POSITIONS_MOBILE = [
  { top: "8%", left: "15%" },
  { top: "8%",  left: "50%" },
  { top: "8%", left: "82%" },
  { top: "25%", left: "10%" },
  { top: "28%", left: "45%" },
  { top: "25%", left: "80%" },
  { top: "42%", left: "20%" },
  { top: "45%", left: "55%" },
  { top: "62%", left: "12%" },
  { top: "65%", left: "48%" },
  { top: "62%", left: "80%" },
  { top: "78%", left: "45%" },
];

export default function FlowerGarden({ section, id }) {
  const [activeWish, setActiveWish] = useState(null);
  const [bloomedIds, setBloomedIds] = useState(new Set());
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const sectionWishes = wishes.filter((w) => w.section === section && !w.secret);
  const secretWish = section === "garden" ? wishes.find((w) => w.secret) : null;
  
  let positions;
  if (section === "garden") {
    positions = isMobile ? GARDEN_POSITIONS_MOBILE : GARDEN_POSITIONS;
  } else {
    positions = isMobile ? VOICES_POSITIONS_MOBILE : VOICES_POSITIONS;
  }
  const total = sectionWishes.length;

  const handleClick = (data) => {
    setActiveWish(data);
    setBloomedIds((prev) => new Set([...prev, data.id]));
  };

  return (
    <section
      id={id}
      style={{
        position: "relative",
        minHeight: isMobile ? "auto" : 520,
        padding: isMobile ? "1rem 0.5rem 3rem" : "2rem 1rem 4rem",
      }}
    >
      {section === "garden" && (
        <div
          style={{
            position: "fixed",
            top: "1.2rem",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 100,
            background: "rgba(255,182,200,0.1)",
            border: "1px solid rgba(255,182,200,0.25)",
            borderRadius: 50,
            padding: isMobile ? "0.3rem 1rem" : "0.35rem 1.2rem",
            fontFamily: "'Playfair Display', serif",
            fontSize: isMobile ? "clamp(0.65rem, 2.5vw, 0.75rem)" : "0.75rem",
            color: "rgba(255,200,225,0.8)",
            backdropFilter: "blur(8px)",
            letterSpacing: "0.08em",
          }}
        >
          {bloomedIds.size} of {total} bloomed 🌸
        </div>
      )}

      <div style={{ position: "relative", minHeight: isMobile ? 600 : 480, maxWidth: 700, margin: "0 auto" }}>
        {sectionWishes.map((w, i) => (
          <Flower
            key={w.id}
            data={w}
            isBloomed={bloomedIds.has(w.id)}
            isActive={activeWish?.id === w.id}
            onClick={handleClick}
            style={positions[i] || { top: "50%", left: "50%" }}
          />
        ))}

        {secretWish && (
          <Flower
            data={secretWish}
            isBloomed={bloomedIds.has(secretWish.id)}
            isActive={activeWish?.id === secretWish.id}
            onClick={handleClick}
            style={{ bottom: "2%", left: "2%", top: "auto" }}
          />
        )}
      </div>

      <WishCard wish={activeWish} onClose={() => setActiveWish(null)} />
    </section>
  );
}
