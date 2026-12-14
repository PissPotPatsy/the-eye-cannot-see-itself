# The film

*The Eye Cannot See Itself* as a visual novel that plays like a film. Every line of the story appears on screen over its own painted shot: 566 lines, 638 shots, nine chapters, about 55 minutes at normal pace.

![Six shots from the film](preview/first-paintings.jpg)

![The laugh, chapter II](preview/the-laugh.gif)

## Watch it

Open `index.html` in a browser, straight from a downloaded or cloned copy of the repo. It is one self-contained file with no build step and no server. It loads four typefaces from Google Fonts and falls back to system fonts offline.

It also plays online at <https://pisspotpatsy.github.io/the-eye-cannot-see-itself/>. A workflow publishes it there each time `main` changes, and the `index.html` at the repo root sends visitors to this folder.

- Space pauses. Left and right arrows step one line.
- Click the middle of the frame to pause, the edges to step.
- The bar underneath jumps by chapter, changes the pace, and turns the sound off.
- F goes full screen. M mutes.
- Sound starts when you press Begin. If you hear nothing, check the tab or page is not muted.

## How it is made

Nothing here is a stored image. Each shot is painted in the browser when its line comes up, from brush strokes and ink lines on a canvas, then given a slow camera move and live light.

The paintings move. Figures are repainted several times a second, so they breathe, blink, talk when the line is theirs, and move from the pose they held in the last shot into the new one. Inserts act too: hands meet, a stamp lands, a word is struck out, the sun climbs and a shadow shortens. Thirty lines that carry the story get a longer hold, a slow push-in and a swell in the score.

Nothing is a stored sound either. Each place has its own air (the kettle, the vault's fans and relays, wind on the platform), the Lattice hums wherever a green light is watching and stops at 9:04, and the tune sung on the platform returns in Tobin's kitchen theme and at the end.

| File | What it holds |
|---|---|
| `src/paint.js` | The paint engine: brush-stroke fills that take the scene's light, ink outlines, glows, paper grain |
| `src/cast.js` | The cast as jointed figures with poses and expressions; faces gain detail as the camera closes in |
| `src/sets1.js` `sets2.js` `sets3.js` | Locations: Unit 4-119, the booth, the relay vault, the platform, the cell and the rest |
| `src/vig1.js` | Inserts: Forecasts, files, books, the envelope, the sliver, hands |
| `src/vig2.js` | Plates: the Nietzsche and Watts passages drawn as engravings |
| `src/script1.js` `script2.js` `script3.js` | The storyboard: one entry per line of the story, each naming its shot |
| `src/anim.js` | Acting: pose blending, idle motion, talking, walking, and the flame painter |
| `src/sound.js` | The sound: room tone for each location, scene effects, the Lattice hum, and a composed score, all synthesised in the browser |
| `src/player.js` | The projector: transitions, camera drift, film grain, captions, controls |
| `src/index.tmpl.html` | The page shell and styles |

A storyboard entry is the line of text plus a shot string, for example:

```js
N(`Then he laughed.`, 'kitchen c=@R,3.3 R=tobin:sit:laugh');
```

`kitchen` is the set, `R=tobin:sit:laugh` seats Tobin at the right-hand mark, laughing, and `c=@R,3.3` puts the camera on his face at 3.3× zoom. `N` is narration, `D` is dialogue with a name plate, `Q` is a quotation. A `more:[...]` list gives one line several shots.

## Build and check

```
node build.js        # joins src/ into index.html
node check-text.js   # confirms the captions match ../the-eye-cannot-see-itself.md word for word
```

If the story text changes, edit the matching lines in `src/script*.js`, then run both commands. `check-text.js` prints the first place the film and the story disagree.
