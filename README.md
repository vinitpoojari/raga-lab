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

### Janya index

Save [Karnatik](https://www.karnatik.com/janyalist2.shtml) and
[Wikipedia](https://en.wikipedia.org/wiki/List_of_Janya_ragas) as HTML, then run
`ruby --disable-gems docs/import-janyas.rb karnatik.html wikipedia.html` from the project root.
Review the generated [catalogue](src/karnatik.js) before publishing; live pages may change.

Existing names take priority. Matching folds common transliteration differences
and compares parent and ordered scales, not just pitch sets. Wikipedia links to
Karnatik, so agreement is not independent verification. Without a match, only
single parsed forms with no corresponding Wikipedia name are admitted, marked
unconfirmed and excluded from builder and grahabhedam suggestions. Spelling
variants may still hide duplicates. The importer limits additions to parent
notes and clear Sa-to-Sa notation; excluded forms (including foreign notes)
are not necessarily errors. Scales alone do not define a raga.

### Ear training

Start with Sa–Pa–upper Sa or go straight to Ri/Ga. Choose a swara, walk to it,
then try the direct jump. Sing on a vowel before attaching a syllable. For
practice away from the screen use the six-turn eyes-closed drill. In Play,
name one to three notes after Sa. A missed question replays your attempt and
the target. Question three favours a frequently confused pair when available.
Local scores count whole questions, not individual notes, and mix-ups are
counted by position. No microphone is required. Optional pitch matching uses
a steady window, octave equivalence and a 40-cent tolerance, not speech
recognition or gamaka evaluation. Audio stays local.

Design references (exercises are original):
- [Carnatic Music Reader 1](https://shruthiadelaide.com.au/wp-content/uploads/2023/06/Carnatic-Music-Reader-1.pdf#page=31): progressive ascent/descent and repeated-note practice. These lessons use Shankarabharanam subsets instead of the reader’s Mayamalavagowla curriculum.
- [ToneDear functional training](https://tonedear.com/ear-training/functional-solfege-scale-degrees): identify notes relative to a tonal reference; here Sa replaces a chord progression.
- [Scale-degree hearing](https://www.musictheory.education/music-theory-level-3/ch-3-21-scale-degrees): sing back toward the tonic.
- [Spaced retrieval](https://www.retrievalpractice.org/strategies/optimal-spacing): revisit short tests across days. Round lengths and difficulty are design choices, not validated thresholds.
