# 🌸 Her Little Universe

A cinematic, interactive birthday website built in React + Vite.

## Quick Start

```bash
npm install
npm run dev
```

## Personalisation Guide

All editable content lives in **one file**: `src/data/wishes.js`

| What to edit | Where |
|---|---|
| Wishes & names | `wishes[]` array |
| Baby captions | `babyNotes[]` array |
| Love memory notes | `lightbulbMemories[]` array |
| Background music | `src/hooks/useAudio.js` → `MUSIC_URL` |
| Photos | Replace `.photo-placeholder` divs with `<img>` tags |

## Flower Colors
- `"pink"` → Friends
- `"white"` → Cousins  
- `"yellow"` → Family
- `"lavender"` → Sister

## Secret Flower
One flower has `secret: true` — hidden in the bottom-left corner of the garden. No label. Finding it reveals the most personal message.

## Build for Production

```bash
npm run build
```
Then deploy the `dist/` folder to Netlify, Vercel, or any static host.
