# America Aavi — Official Movie Website

A comedy-horror themed promotional website for ***America Aavi*** (starring Maaveeran Napoleon, written & directed by Thanjai JPR, produced by Dhanoosh Napoleon & Gunal Napoleon under Jeevan Films — **Worldwide Release: December 11, 2026**).

## Features
- **Live Release Countdown** to the Worldwide December 11, 2026 theatrical release
- **Interactive U.S. Theatre Finder (27 Theatres across 18 States)** with search, state pills, chain (`REG`, `AMC`, `CNMK`, `CLG`, `HARK`, `MARCUS`) & format (`IMAX`, `RPX`, `XD`) filters, Ticket Stub vs. Table view toggle, bookmarking (`localStorage`), and direct official ticket links
- **Movie Dossier & Spook-o-Meter** highlighting story synopsis, production milestones (1st Tamil film shot entirely in the U.S., 200+ U.S.-based debutant professionals from 40+ countries), and full technical crew billing
- **Official Poster Gallery & Lightbox** featuring all 4 official posters
- **Comedy-Horror Interactive Extras**: toggleable haunted-mansion **Lantern** spotlight mode, clickable **Tap the Aavi** quips, and an opening-night **Ghost Survival Quiz**

## Project Structure
```text
.
├── index.html      # Main page structure & modals
├── styles.css      # Midnight-mansion comedy-horror styling
├── app.js          # Theatre directory, countdown, lightbox & quiz logic
└── assets/         # Official movie posters & banner artwork
```

## Run Locally or Deploy
This is a zero-build static site (`HTML` / `CSS` / `JS`). Open `index.html` directly in a browser, run a local server (`python3 -m http.server 8000`), or enable **GitHub Pages** from the repository's **Settings → Pages** (`main` branch, `/ (root)`).
