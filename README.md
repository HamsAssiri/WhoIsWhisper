# Whisper's Browser 🫧

**My personal website, designed as a browser.**
Instead of a regular portfolio, every part of me lives inside a browser feature.

☍ **Live:** [hamsassiri.github.io/WhoIsWhisper](https://hamsassiri.github.io/WhoIsWhisper/)

![preview](pics/preview.png)

## ✦︎ the idea
| browser part | what's inside |
|---|---|
| typing the address + loading bar | the intro |
| History page | my experience, with a bar showing how long each role lasted |
| Bookmarks | my projects, UML diagrams, designs and simplified notes |
| Tabs | my skills |
| Extensions | things from life: writing, languages, design |
| ع / EN button | Arabic by default, English one click away |

## ✦︎ built with
Plain **HTML, CSS and JavaScript**, no frameworks.
Each window is its own HTML file, loaded into one shared window when its card is clicked.

## ✦︎ structure
​```
index.html      → browser bar, home page, shared window
who.html, skills.html, experience.html, works.html, find-me.html → the windows
en/             → English versions of the windows
script.js       → windows, intro, language switch, little browser tricks
style.css       → everything you see
pics/           → images
​```

## ▷ run it locally
Open the folder in VS Code and use **Live Server**
(the windows load with `fetch`, so opening `index.html` directly won't work).

---
<sub>designed and built by Hams · started September 2026 ⋆˙⟡</sub>
