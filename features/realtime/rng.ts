import seedrandom from "seedrandom";

export function makeRng(seed = "eternalabs") {
  return seedrandom(seed);
}

// random with symmetric range
export function jitter(rng: seedrandom.PRNG, base: number, pct = 0.01) {
  const delta = (rng() * 2 - 1) * pct; // -pct..+pct
  return base * (1 + delta);
}
