import { useMemo, useState, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import { RotateCcw, X } from "lucide-react";
import { getMoodLabel, initialPetState, nextPetState, type PetMood } from "../shared/pet";
import "./styles.css";

const moodFaces: Record<PetMood, string> = {
  idle: "•ᴗ•",
  happy: "^ᴗ^",
  sleepy: "-ᴗ-",
  curious: "oᴗo",
  focused: "•̀ᴗ•́"
};

function LumiPet() {
  const [pet, setPet] = useState(initialPetState);

  const auraStyle = useMemo(
    () => ({
      "--mood-color": moodColor(pet.mood)
    }),
    [pet.mood]
  );

  return (
    <main className="stage" style={auraStyle as CSSProperties}>
      <section className="bubble" aria-live="polite">
        <strong>{getMoodLabel(pet.mood)}</strong>
        <span>{pet.message}</span>
      </section>

      <button
        className={`pet pet-${pet.mood}`}
        type="button"
        aria-label={`Lumi is ${pet.mood}`}
        onClick={() => setPet((current) => nextPetState(current))}
      >
        <span className="pet__antenna" />
        <span className="pet__face">{moodFaces[pet.mood]}</span>
        <span className="pet__glow" />
      </button>

      <nav className="controls" aria-label="Window controls">
        <button type="button" title="Reset position" onClick={() => void window.lumi?.resetPosition()}>
          <RotateCcw size={16} />
        </button>
        <button type="button" title="Quit" onClick={() => void window.lumi?.quit()}>
          <X size={16} />
        </button>
      </nav>
    </main>
  );
}

function moodColor(mood: PetMood) {
  const colors: Record<PetMood, string> = {
    idle: "#67e8f9",
    happy: "#facc15",
    sleepy: "#a78bfa",
    curious: "#34d399",
    focused: "#fb7185"
  };

  return colors[mood];
}

createRoot(document.getElementById("root")!).render(<LumiPet />);
