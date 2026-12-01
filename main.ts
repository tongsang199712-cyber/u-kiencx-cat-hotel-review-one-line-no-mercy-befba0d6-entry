import { mkdirSync, writeFileSync } from "node:fs";

// One-line hotel review, written in a cat's voice: the human is the hotel.
// Setup covers the bed (sunbeam suite), the food (one tin) and the staff
// (a concierge apologising in a baby voice); the punch lands at the end —
// the guest is never checking out. Kept to a single line, no trailing
// newline, so the file is exactly this string and nothing else.
const review =
  "The suite is a sunbeam, the restaurant serves one tin, and the concierge apologises in a baby voice — five stars, I live here now.";

function writeReview(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

writeReview(review);
