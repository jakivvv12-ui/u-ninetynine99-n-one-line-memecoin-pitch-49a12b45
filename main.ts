import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Memecoin Pitch: $LEFTSOCK — the coin backed by every left
// sock the dryer ever ate. The pitch only works for this name: no other
// coin is redeemable the day the dryer gives the socks back.
// Kept short on purpose: the tie-break favours fewer bytes, and the
// joke has to land in a single beat, straight-faced, like a real pitch.
const entry =
  "LeftSock is the only coin backed by every left sock the dryer ever ate, redeemable the day your dryer gives them back.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, entry, "utf8");
