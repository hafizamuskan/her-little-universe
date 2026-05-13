import { useEffect } from "react";

const STAR_COLORS = ["#ffb6c8", "#ff69b4", "#ff1493", "#ff6b9d", "#ff85b3", "#ffa0c0"];

export default function CursorPetals() {
  useEffect(() => {
    // Add CSS for star animation
    const style = document.createElement("style");
    style.textContent = `
      @keyframes starFloat {
        0% {
          opacity: 1;
          transform: translate(0, 0) scale(1);
        }
        100% {
          opacity: 0;
          transform: translate(var(--tx), var(--ty)) scale(0);
        }
      }
      
      @keyframes petalFall {
        0% {
          opacity: 0.85;
          transform: translateY(0) rotate(0deg);
        }
        100% {
          opacity: 0;
          transform: translateY(100px) rotate(360deg);
        }
      }
    `;
    document.head.appendChild(style);

    let lastSpawn = 0;
    let angle = 0;

    // Generate heart pattern coordinates
    const generateHeartOffset = () => {
      const t = (angle % (Math.PI * 2)) / (Math.PI * 2);
      const x = 16 * Math.sin(t) ** 3;
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      angle += 0.3;
      return { x: x * 1, y: -y * 1 };
    };

    const onMove = (e) => {
      const now = Date.now();
      if (now - lastSpawn < 50) return;
      lastSpawn = now;

      const star = document.createElement("div");
      const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
      const size = 4 + Math.random() * 4;
      
      // Get heart pattern offset
      const offset = generateHeartOffset();
      
      // Random slight variation
      const randomX = (Math.random() - 0.5) * 20;
      const randomY = (Math.random() - 0.5) * 20;

      // Create star shape using SVG or CSS
      star.innerHTML = `
        <svg width="${size * 2.5}" height="${size * 2.5}" viewBox="0 0 24 24" fill="${color}">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      `;

      const startX = e.clientX + randomX;
      const startY = e.clientY + randomY;
      const endX = startX + offset.x;
      const endY = startY + offset.y;

      star.style.cssText = `
        position: fixed;
        left: ${startX}px;
        top: ${startY}px;
        width: ${size * 2.5}px;
        height: ${size * 2.5}px;
        pointer-events: none;
        z-index: 9999;
        --tx: ${endX - startX}px;
        --ty: ${endY - startY}px;
        animation: starFloat 1.5s ease-out forwards;
        filter: drop-shadow(0 0 3px ${color});
      `;

      document.body.appendChild(star);
      star.addEventListener("animationend", () => star.remove());
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.head.removeChild(style);
    };
  }, []);

  return null;
}
