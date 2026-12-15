import { mkdirSync, writeFileSync } from "node:fs";

// Reusable image formula: face lock + style/light lock + slotted template,
// one example character in three scenes, and a pass/fail checklist.
const entry = [
  "FACE LOCK Mara,34: oval face; wide-set hazel eyes; straight dark brows; narrow nose, left nostril higher; full lower lip; mole below right mouth corner; freckles/pores; centre-part black bob, high hairline.",
  "STYLE/LIGHT: matte gouache editorial; teal/ochre/cream only; dry-brush grain; warm 3200K key camera-left 45°, soft teal rim right; low contrast, no gloss.",
  "TEMPLATE: [FACE]+[STYLE/LIGHT]; {pose=three-quarter, eyes to lens} {wardrobe=ochre coat} {camera=50mm waist-up} {scene=rainy bookshop}; negative: face drift, extra fingers, plastic skin, blue daylight.",
  "SCENES: 1 rainy bookshop, wet umbrella. 2 dawn bakery, flour sleeve. 3 night train, window reflection. Same mole, brows, bob in all.",
  "CHECK pass/fail: eye spacing/brows match? mole side right? hairline same? key left+warm? palette held? 5 fingers/hand? grain, not plastic? Any fail: reroll changing only {scene}/{pose}. New character: swap FACE block only.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
