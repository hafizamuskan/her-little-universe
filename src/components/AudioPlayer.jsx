import { useAudio } from "../hooks/useAudio";

export default function AudioPlayer() {
  const { isPlaying, toggle } = useAudio();

  return (
    <button
      onClick={toggle}
      title={isPlaying ? "Mute music" : "Play music"}
      style={{
        position: "fixed",
        top: "1.2rem",
        right: "1.2rem",
        zIndex: 300,
        background: "rgba(255,182,200,0.12)",
        border: "1px solid rgba(255,182,200,0.3)",
        borderRadius: "50%",
        width: 40,
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.1rem",
        cursor: "pointer",
        backdropFilter: "blur(8px)",
        transition: "background 0.3s",
      }}
    >
      {isPlaying ? "🔇" : "🎵"}
    </button>
  );
}
