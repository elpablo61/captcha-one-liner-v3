// The Funniest CAPTCHA One-Liner — entry for make.fun (v3).
// A CAPTCHA challenge speaks to the human trying to prove they are
// not a robot: polite, suspicious, and faintly smug. This time the
// trap is the slider: a flawless drag is exactly what gives you away.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The slider sting: perfection is the tell. A flawless drag is the
// most robotic thing a hand can do, so the machine demands a do-over
// — the only test a human passes by failing better.
const ENTRY =
  "Please drag the slider to prove you're human. You did it in one perfect motion — humans are never perfect. Try again, but worse.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Clear the output dir's contents only — never remove the dir itself.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
