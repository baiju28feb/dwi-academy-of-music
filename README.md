# Dwi Academy of Music: website designs

Five static designs to compare. No build step. `index.html` is the page for choosing one.

| Folder | Design |
| --- | --- |
| `world/` | Scroll-through 3D world. Uses the scroll-world engine (MIT, licence in the folder) |
| `instruments/` | Playable instruments |
| `stage/` | Recital stage with curtains and a spotlight |
| `rooms/` | Led by photos of the rooms. A built React page that uses React Bits components (licence in the folder) |
| `woven/` | Names turned into gamosa-style patterns and tunes |

`shared/` holds the logo, photos, and the facts and trial form used by `stage/` and `woven/`.

Run locally with `python3 -m http.server`, then open http://localhost:8000.

At launch: keep one design, fill in everything marked `class="ph"`, and remove the `noindex` tag and `shared/demo.js`.
