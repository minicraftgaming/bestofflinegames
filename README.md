# Best Offline & Low-Interruption Mobile Games Showcase

An interactive **GitHub Pages** directory featuring popular and offline-capable free iOS and Android games built by [Abtrivix](https://abtrivix.com) *(full solo-developer disclosure)* alongside well-known community classics.

* **Live Catalog Site (enable GitHub Pages on `main`):** https://minicraftgaming.github.io/bestofflinegames/
* **Studio Pages:** [Google Play](https://play.google.com/store/apps/dev?id=8587215467341010799) · [Apple App Store](https://apps.apple.com/us/developer/atul-tripathi/id6799184157)

---

## Abtrivix Releases (Full Disclosure — Popular & Flagship Titles First)

| Game | Category | Highlights & Ad-Free Start | Links |
| :--- | :--- | :--- | :--- |
| **Word Slam: Online Multiplayer** | Word & Trivia | `1,000` solo stages, `1v1` friend rooms, `2,283` curated words | [iOS](https://apps.apple.com/us/app/word-slam-online-multiplayer/id6811384210) · [Android](https://play.google.com/store/apps/details?id=com.abtrivix.slam) |
| **Snake Puzzle: Apple Eater** | Logic & Numbers | `550` built-in levels across `4` worlds, no interstitials first `10`, offline | [iOS](https://apps.apple.com/us/app/snake-puzzle-apple-eater/id6804364843) · [Android](https://play.google.com/store/apps/details?id=com.abtrivix.snakepuzzle.appleeater) |
| **Guess the Player: IPL Edition** | Word & Trivia | `6` cricket modes, `3x3` Griddy matrix, `2–10P` Party & LAN P2P, offline | [iOS](https://apps.apple.com/us/app/guess-the-player-ipl-edition/id6799184155) · [Android](https://play.google.com/store/apps/details?id=com.abtrivix.gtp.iplguess) |
| **DRIFT: Cosmic Gravity Puzzle** | Gravity & Physics | `700` solver-verified levels, `14` mechanics, Daily, offline | [iOS](https://apps.apple.com/us/app/drift-cosmic-gravity-puzzle/id6803600213) · [Android](https://play.google.com/store/apps/details?id=com.abtrivix.drift) |
| **WormGo** | Logic & Numbers | `1,000` untangle levels, `19` themes, **ad-free L1–14**, offline | [iOS](https://apps.apple.com/us/app/wormgo/id6799508225) · [Android](https://play.google.com/store/apps/details?id=com.abtrivix.wormgo) |
| **Planet Jump: Gravity Puzzle** | Gravity & Physics | `300` levels + Endless, **ad-free Levels 1–19**, offline | [iOS](https://apps.apple.com/us/app/planet-jump-gravity-puzzle/id6834856808) · [Android](https://play.google.com/store/apps/details?id=com.abtrivix.planet.jump) |
| **Tether: Gravity Puzzle** | Gravity & Physics | `600` caves, `23` mechanics, **ad-free Caves 1–19**, offline | [iOS](https://apps.apple.com/us/app/tether-gravity-puzzle/id6807263133) · [Android](https://play.google.com/store/apps/details?id=com.abtrivix.tether) |
| **Release Rush: Free The Cars** | Gravity & Physics | `56` curated + endless, `8` figure-8 tracks, **ad-free L1–19** | [iOS](https://apps.apple.com/us/app/release-rush-free-the-cars/id6830254274) · [Android](https://play.google.com/store/apps/details?id=com.abtrivix.release.rush.free.the.cars) |
| **NumPath Puzzle** | Logic & Numbers | One-stroke `3x3–7x7` paths, ice/locks/portals, Speed Run, offline | [iOS](https://apps.apple.com/us/app/numpath-puzzle/id6816469160) · [Android](https://play.google.com/store/apps/details?id=com.abtrivix.numpathpuzzle) |
| **Sudoku Multimode** | Logic & Numbers | `2x2–9x9` grids (`5x5`, `7x7`), **zero forced interstitials**, offline | [iOS](https://apps.apple.com/us/app/sudoku-multimode/id6799971103) · [Android](https://play.google.com/store/apps/details?id=com.abtrivix.sudoku.sudoku_multimode) |

---

## Community Benchmarks (Non-Abtrivix Classics)

Players on mobile gaming communities frequently recommend these established titles for completely uninterrupted offline play:

* **Simon Tatham's Portable Puzzle Collection** — Open-source collection of ~40 classic logic puzzles (Sudoku, Slitherlink, Bridges, Loopy) with zero ads.
* **Baba Is You** — Paid rule-rewriting block-pushing puzzle, 100% offline.
* **Monument Valley Series** — Paid calm isometric perspective puzzles, 100% offline.
* **Knotwords** — Logic-crossword hybrid great for offline sessions.
* **Wordfeud** — Clean cross-platform turn-based word game.

---

## Web App Structure & Local Preview

* `index.html` — Responsive UI with `VideoGame`, `CollectionPage`, and `FAQPage` JSON-LD structured data.
* `styles.css` — Zero-dependency responsive dark theme.
* `app.js` — Client-side search, category/source toggles, and FAQ renderer loading `./data/catalog.json`.
* `data/catalog.json` — Clean public metadata for all 15 listed titles and FAQ answers.

Run locally with any static server:

```bash
python -m http.server 8080
```
