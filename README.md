# Raga Lab

A browser tool for learning Carnatic ragas: hear the notes against a shruti, sing and get pitch-matched feedback, generate foundation drills, and compare ragas to approach one from another you know.

## Run
No build step. The mic needs `localhost` or HTTPS:

```bash
npm start            # or: python3 -m http.server 5173
# open http://localhost:5173
```
In VS Code you can also use the Live Server extension.

## Structure
| File | Role |
|---|---|
| `index.html` | Page shell; loads scripts in order |
| `css/styles.css` | Theme tokens (light/dark) and layout |
| `src/data.js` | Swara table, 72 generated melakartas, curated janyas |
| `src/audio.js` | Synth tone, gamaka (kampita, jaru), drone, playback |
| `src/pitch.js` | Autocorrelation pitch detection from the mic |
| `src/ui-core.js` | Raga list, tabs, render |
| `src/learn.js` / `practise.js` / `compare.js` | The three tabs |
| `src/main.js` | Init |

Scripts are classic (not ES modules) and share globals, so load order in `index.html` matters.

## Adding a raga
Append a row to the janya array in `src/data.js`:
`[name, parentMelakartaNumber, arohana, avarohana, feel, gamakas, tip]`
Swaras use `S R1 R2 R3 G1 G2 G3 M1 M2 P D1 D2 D3 N1 N2 N3`; `'` marks the upper octave (`S'`). Gamakas: `"G3:k"` (kampita/oscillation) or `"M1:j"` (jaru/slide).

See `docs/ROADMAP.md` for next steps.
