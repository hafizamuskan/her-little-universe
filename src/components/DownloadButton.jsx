import { useState } from "react";

export default function DownloadButton() {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const el = document.getElementById("garden");
      if (!el) return;
      const canvas = await html2canvas(el, { backgroundColor: "#0d0a12", scale: 2 });
      const link = document.createElement("a");
      link.download = "birthday-garden.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (e) {
      console.error("Download failed", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      style={{
        position: "fixed",
        bottom: "clamp(1rem, 3vw, 1.4rem)",
        right: "clamp(1rem, 3vw, 1.4rem)",
        zIndex: 300,
        background: "rgba(255,182,200,0.1)",
        border: "1px solid rgba(255,182,200,0.3)",
        borderRadius: 50,
        padding: "clamp(0.45rem, 2vw, 0.55rem) clamp(0.8rem, 3vw, 1.2rem)",
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(0.65rem, 2.5vw, 0.75rem)",
        color: "rgba(255,200,220,0.8)",
        cursor: loading ? "wait" : "pointer",
        backdropFilter: "blur(8px)",
        letterSpacing: "0.06em",
        transition: "all 0.3s",
        whiteSpace: "nowrap",
        minHeight: "44px",
        minWidth: "44px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onMouseEnter={(e) => {
        e.target.style.background = "rgba(255,182,200,0.2)";
      }}
      onMouseLeave={(e) => {
        e.target.style.background = "rgba(255,182,200,0.1)";
      }}
    >
      {loading ? "Saving…" : "Save Garden 🌸"}
    </button>
  );
}
