# Caffè Italiano · A1 — Speed Dating Language Course

Built for Day 8 ("Learning languages") of [Advent of AI Slop](https://advent-of-slop.quesma.com).

**Live page:** https://ripsota.github.io/advent-of-slop-08-learning-languages/

## What was built

An interactive A1-level Italian course styled as an evening at an Italian speed-dating café:

1. **Profile Setup:** Choose your gender (*Donna*, *Uomo*, *Non-binario* — adapting Italian grammatical agreement in greetings and reactions) and who you want to meet (*Donne*, *Uomini*, *Non-binari*, or *Tutti* with per-table selection).
2. **5 Speed-Dating Tables:** Meet the **Doctor**, **IT Nerd**, **Sport Freak**, **Travel Enthusiast**, and **Teacher**.
3. **Introductions & 10 Target Words:** Each character introduces their job and hobbies in simple A1 Italian with audio playback, toggleable English translation, and 10 clickable vocabulary words highlighted directly in the text.
4. **3D Memory Cards:** Flip through 10 flashcards per character with phonetic guides, example sentences, Italian speech synthesis, shuffle/filter controls, and mastery tracking saved in `localStorage`.
5. **Fill-in-the-Sentence Quiz:** Complete 10 A1 sentences (*Completa la frase*) using the vocabulary learned on that date to unlock a second-date match score.

## Sources

- **Typography:** [Google Fonts](https://fonts.google.com/) (`Fraunces` and `Plus Jakarta Sans`)
- **Italian Pronunciation:** Pre-generated native Italian neural audio clips via [edge-tts](https://github.com/rany2/edge-tts) (`it-IT-IsabellaNeural`, `it-IT-DiegoNeural`, `it-IT-ElsaNeural`), with browser [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) (`it-IT`) fallback
- **Sound Effects:** Browser [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) (synthesized café bell, card flip, and quiz chimes; no external audio assets)
- **Illustrations & Curriculum:** Custom inline SVG portraits (`src/portraits.ts`) and original A1 Italian curriculum (`src/data/curriculum.ts`)
- **Starter Template:** [QuesmaOrg/advent-of-slop-template](https://github.com/QuesmaOrg/advent-of-slop-template)

## How it was made

- **Model:** Gemini 4 Hydrogen (High)
- **Agent:** Antigravity
- **Tokens used:** Not exposed inside the agent session

## Commands

```sh
pnpm install
pnpm dev      # http://localhost:5173/
pnpm build    # typecheck and build to dist/
```
