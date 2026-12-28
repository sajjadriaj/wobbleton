<p align="center">
  <img src="docs/banner.webp" alt="Wobbleton: tired of app subscriptions? Same." width="100%">
</p>

<p align="center">
  <b>A whole learning world for curious kids.</b><br>
  No subscription. No ads. No accounts. No internet.
</p>

<h3 align="center"><a href="https://sajjadriaj.github.io/wobbleton/">▶ Play it now</a> &nbsp;·&nbsp; <a href="https://github.com/sajjadriaj/wobbleton/releases/latest/download/Wobbleton.apk">⬇ Get the Android app</a></h3>

<table>
  <tr>
    <td><img src="docs/home.webp" alt="Home map with places to visit"></td>
    <td><img src="docs/dinos.webp" alt="Dino Land and its games"></td>
    <td><img src="docs/circuit.webp" alt="Finding what completes an electric circuit"></td>
  </tr>
  <tr>
    <td><img src="docs/jars.webp" alt="Remembering what is in the jars"></td>
    <td><img src="docs/friends.webp" alt="Matching friends to their flags"></td>
    <td><img src="docs/reading.webp" alt="The Reading room"></td>
  </tr>
</table>

## Inside

- 🎲 **80+ games**: maths, reading, science, space, dinosaurs, maps, puzzles
- 📖 **5 story quests**: 56 chapters, from the Arabian Nights to a festival trip around the world
- 🎬 **12 cartoons**: short, and made for curious questions
- 🧠 **Smart level**: gets harder as your child gets better

The Android app asks for **zero permissions**, so it cannot go online. Nothing is tracked.

## Install

**Android or Fire tablet:** download [Wobbleton.apk](https://github.com/sajjadriaj/wobbleton/releases/latest/download/Wobbleton.apk) on the tablet, open it, and allow installing from that app when asked. Needs Android 5.1 or newer.

**From source:** `python3 -m http.server -d web 8000`, then open `localhost:8000`.

<details>
<summary>Build the Android app yourself</summary>

Needs JDK 21 and Android SDK 35.

```bash
VERSION=10 bash android/build.sh
adb install -r Wobbleton.apk
```

The first build creates your own signing key, `android/wobbleton.keystore`. Back it up: updates need the same key.
</details>

## Under the hood

Plain JavaScript on one canvas. No framework, no dependencies. The [working notes](docs/NOTES.md) explain how to add games, stories and voices.

<sub>Font: [Fredoka](licenses/LICENSE-fredoka.txt). Pictures: [Fluent Emoji](licenses/LICENSE-fluent-emoji.txt), [flag-icons](licenses/flag-icons-MIT.txt). Maps: [world-atlas](licenses/world-atlas-ISC.txt). Sound made with MusicGen, for non-commercial use.</sub>
