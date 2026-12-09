// Wi-Fi Password Punchline Sprint — one line of comedy about Wi-Fi passwords.
//
// The entry is a single joke, written verbatim to /output/entry.txt. The
// sealed scorer only accepts UTF-8 text of 1 to 140 characters, so the line
// is kept to 138 characters: one scene, one snap, no explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our Wi-Fi password has been taped under the router since 2019, so the only hacker who can't break in is the one who can't reach the shelf.";

// The gate only accepts 1 to 140 characters of UTF-8 text, so fail loudly
// here instead of shipping an entry the scorer would list as invalid.
if (JOKE.length < 1 || JOKE.length > 140 || JOKE.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 characters, got ${JOKE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE + "\n", "utf8");
