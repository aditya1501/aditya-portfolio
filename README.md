# Portfolio

Source for [aditya1501.github.io/aditya-portfolio](https://aditya1501.github.io/aditya-portfolio/), the portfolio of Aditya Rao, a backend software engineer in Bengaluru.

It is a static site in plain HTML, CSS and JavaScript, with no build step.

- The 3D hero uses Three.js. It loads after the page, stops drawing when off screen, and is skipped on small screens and for visitors who prefer reduced motion.
- Fonts are self-hosted (Orbitron and Rajdhani, under the SIL Open Font License in `fonts/`).

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
