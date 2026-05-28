export type PetMood = "idle" | "happy" | "sleepy" | "curious" | "focused";

export type PetState = {
  mood: PetMood;
  taps: number;
  message: string;
};

export const initialPetState: PetState = {
  mood: "idle",
  taps: 0,
  message: "Ready to float."
};

const moodCycle: PetMood[] = ["happy", "curious", "focused", "sleepy", "idle"];

const moodMessages: Record<PetMood, string> = {
  idle: "Just vibing.",
  happy: "That tickled.",
  sleepy: "Power-saving mode.",
  curious: "What are we building?",
  focused: "Tiny focus aura enabled."
};

export function nextPetState(state: PetState): PetState {
  const mood = moodCycle[state.taps % moodCycle.length];

  return {
    mood,
    taps: state.taps + 1,
    message: moodMessages[mood]
  };
}

export function getMoodLabel(mood: PetMood) {
  return mood[0].toUpperCase() + mood.slice(1);
}
