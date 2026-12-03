# Jasmine Nicole Chua — Graphic Design Portfolio

Minimalist graphic design portfolio showcasing branding, print, and digital visual works.

**Live Preview (GitHub Pages):** `https://choochoootrain.github.io/graphic-design-portfolio/`

## Features
- **Gallery-First Minimalist Design**: `#FAFAFA` off-white light mode and `#121212` charcoal dark mode with a Warm Terracotta accent.
- **Proportional Masonry Grid**: Responsive 3-column layout (2 columns on tablet, 1 on mobile) that adapts to each artwork's natural aspect ratio.
- **Interactive Category Filters**: Filter by *All*, *Editorial & Posters*, *Social Media & Campaigns*, and *Presentations & Print*.
- **Full-View Lightbox & PDF Slide Viewer**: Click any piece to view high-resolution artwork with 1.8× click-to-zoom, or browse multi-page PDF decks inline via PDF.js.
- **Printable Resume**: Dedicated [resume.html](resume.html) formatted for PDF export.

## Project Structure
```text
├── index.html          # Main portfolio page
├── styles.css          # Theme variables, masonry grid, and lightbox styles
├── script.js           # Project data, filtering, zoom, and PDF.js viewer
├── resume.html         # Print-ready resume page
└── assets/
    ├── jasmine.jpg     # Profile photo
    └── portfolio/      # High-resolution posters, pubmats, and PDF decks
```

## Local Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/choochoootrain/graphic-design-portfolio.git
   cd graphic-design-portfolio
   ```
2. Start a local static server (required for inline PDF.js slide rendering):
   ```bash
   python -m http.server 8080
   ```
3. Open `http://localhost:8080` in your browser.
