import { useState } from "react";
import Opening from "./components/Opening";
import ConstellationPuzzle from "./components/ConstellationPuzzle";
import FlowerGarden from "./components/FlowerGarden";
import BabyMoon from "./components/BabyMoon";
import LoveTimeline from "./components/LoveTimeline";
import RainMoment from "./components/RainMoment";
import FinalBloom from "./components/FinalBloom";
import CursorPetals from "./components/CursorPetals";
import AudioPlayer from "./components/AudioPlayer";
import DownloadButton from "./components/DownloadButton";
import SectionHeader from "./components/SectionHeader";

// Flow: opening → constellation puzzle → full site
const STAGE = { OPENING: "opening", PUZZLE: "puzzle", UNIVERSE: "universe" };

export default function App() {
  const [stage, setStage] = useState(STAGE.OPENING);
  const [birthdayName, setBirthdayName] = useState(null);

  const handleNameSubmit = (name) => {
    setBirthdayName(name);
    setStage(STAGE.PUZZLE);
  };

  const handlePuzzleUnlock = () => {
    setStage(STAGE.UNIVERSE);
  };

  return (
    <div id="universe">
      <CursorPetals />
      {/* <AudioPlayer /> */}

      {stage === STAGE.OPENING && (
        <Opening onNameSubmit={handleNameSubmit} />
      )}

      {stage === STAGE.PUZZLE && (
        <ConstellationPuzzle name={birthdayName} onUnlock={handlePuzzleUnlock} />
      )}

      {stage === STAGE.UNIVERSE && (
        <>
          <DownloadButton />

          <div style={{ paddingTop: "clamp(2rem, 5vw, 4rem)" }}>
            <SectionHeader
              title="Her Little Universe"
              sub={`A garden of love for ${birthdayName}`}
            />
          </div>

          <div style={{ paddingBottom: "clamp(0.5rem, 2vw, 1rem)" }}>
            <SectionHeader
              title="The Heart of Her Garden"
              sub="Click each flower to reveal a wish"
            />
          </div>
          <FlowerGarden section="garden" id="garden" />

          <BabyMoon />

          <LoveTimeline />

          <div style={{ paddingTop: "clamp(1.5rem, 4vw, 3rem)" }}>
            <SectionHeader
              title="Voices of Love"
              sub="More flowers, more love"
              color="rgba(200,168,232,0.9)"
            />
          </div>
          <FlowerGarden section="voices" id="voices" />

          <RainMoment />

          <FinalBloom name={birthdayName} />
        </>
      )}
    </div>
  );
}
