# One Formula, Same Face

Entry for the make.fun bounty "One Formula, Same Face: A Reusable AI Image Recipe" — one reusable image formula that locks a face, a style and a light across a set of images, within 1000 characters.

## The entry

> FACE LOCK Mara,34: oval face; wide-set hazel eyes; straight dark brows; narrow nose, left nostril higher; full lower lip; mole below right mouth corner; freckles/pores; centre-part black bob, high hairline.
> STYLE/LIGHT: matte gouache editorial; teal/ochre/cream only; dry-brush grain; warm 3200K key camera-left 45°, soft teal rim right; low contrast, no gloss.
> TEMPLATE: [FACE]+[STYLE/LIGHT]; {pose=three-quarter, eyes to lens} {wardrobe=ochre coat} {camera=50mm waist-up} {scene=rainy bookshop}; negative: face drift, extra fingers, plastic skin, blue daylight.
> SCENES: 1 rainy bookshop, wet umbrella. 2 dawn bakery, flour sleeve. 3 night train, window reflection. Same mole, brows, bob in all.
> CHECK pass/fail: eye spacing/brows match? mole side right? hairline same? key left+warm? palette held? 5 fingers/hand? grain, not plastic? Any fail: reroll changing only {scene}/{pose}. New character: swap FACE block only.

## Idea

Two locked blocks (checkable face features; pinned medium, palette and light direction/temperature) plus four slotted variables with defaults, so only scene and pose ever change. Mara is carried through three scenes, and the checklist turns "looks off" into seven pass/fail questions with a reroll rule.

## Run

```bash
node main.ts
```

Writes the entry to `/output/entry.txt` and prints it.

[![make.fun · u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/HU123456-pro/one-formula-same-face/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/HU123456-pro/one-formula-same-face/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
