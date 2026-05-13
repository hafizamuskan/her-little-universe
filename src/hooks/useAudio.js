import { useState, useEffect, useRef } from "react";

const MUSIC_URL = "YOUR_AUDIO_URL_HERE"; // EDIT: replace with your royalty-free piano mp3 URL

export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const howlRef = useRef(null);

  useEffect(() => {
    let unlocked = false;
    const unlock = () => {
      if (unlocked) return;
      unlocked = true;
      try {
        const { Howl } = window.Howl ? window : require("howler");
        howlRef.current = new Howl({
          src: [MUSIC_URL],
          loop: true,
          volume: 0.35,
          html5: true,
        });
        setReady(true);
      } catch {
        // audio not available
      }
      document.removeEventListener("click", unlock);
    };
    document.addEventListener("click", unlock);
    return () => document.removeEventListener("click", unlock);
  }, []);

  const toggle = () => {
    if (!howlRef.current) return;
    if (isPlaying) {
      howlRef.current.pause();
      setIsPlaying(false);
    } else {
      howlRef.current.play();
      setIsPlaying(true);
    }
  };

  return { isPlaying, toggle, ready };
}
