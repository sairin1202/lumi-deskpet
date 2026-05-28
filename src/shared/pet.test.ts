import { describe, expect, it } from "vitest";
import { initialPetState, nextPetState } from "./pet";

describe("pet state", () => {
  it("cycles to the next mood on tap", () => {
    const next = nextPetState(initialPetState);

    expect(next.mood).toBe("happy");
    expect(next.taps).toBe(1);
    expect(next.message).toBe("That tickled.");
  });

  it("keeps cycling through known moods", () => {
    const moods: string[] = [];
    let state = initialPetState;

    for (let index = 0; index < 6; index += 1) {
      state = nextPetState(state);
      moods.push(state.mood);
    }

    expect(moods).toEqual(["happy", "curious", "focused", "sleepy", "idle", "happy"]);
  });
});
