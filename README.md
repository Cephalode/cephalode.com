# cephalode.com

Cephalode's marketing & portfolio website — a static, single-page site for the software & consulting organization. Built with vanilla web technologies, deployed on [Vercel](https://vercel.com).

## Tech Stack

- **Vanilla HTML / CSS / JS** — no build step, no framework dependencies
- **Google Fonts** — [Inter](https://fonts.google.com/specimen/Inter)
- **Particle canvas hero** — custom animated `<canvas>` background on the hero section

## Sections

| Section | Description |
| ------- | ----------- |
| **Hero** | Animated particle canvas, headline & call to action |
| **Services** | What Cephalode offers |
| **Portfolio** | Selected work & case studies |
| **Tech Stack** | Tools & technologies we use |
| **Contact** | Project inquiry form |

## Project Structure

```
.
├── index.html        # Single-page markup
├── css/style.css     # All styling (dark teal theme)
├── js/main.js        # Particle animation, nav, form & reveal logic
├── assets/           # Favicon & static assets
└── .vercel/          # Vercel project configuration
```

## Deployment

The site is deployed on **Vercel**. Pushes to the default branch trigger automatic deployments. To run locally, simply open `index.html` in a browser or serve the directory with any static file server (e.g. `npx serve` or `python3 -m http.server`).

---

© Cephalode
