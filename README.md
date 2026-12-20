# Ashish Salunke — Interactive SEO Portfolio (revised)

A lightweight, responsive portfolio website for GitHub Pages. Unlike a printable CV, this site foregrounds selected work, design and technical SEO capabilities without relying on a visual employment timeline.

## Deploy

1. Extract this ZIP. Copy its CONTENTS to your GitHub Pages repository root.
2. Keep the folder structure unchanged. All CSS and JavaScript are external.
3. Add your original videos to `assets/videos/` (see below).
4. Visit your published site, test both themes, test video demos and the CV link.

No build tools, frameworks, APIs or external CDN dependencies required. To test locally: `python3 -m http.server 8000`, then open `http://localhost:8000`.

## Video setup: four existing MP4s plus RepoHandoff

The four earlier MP4s are not bundled. The supplied RepoHandoff recording was reviewed and used to make its real screenshot, but is intentionally not bundled: it exposes local paths and internal portfolio notes. Record a clean demo before publishing, then copy the five originals/replacement with EXACTLY these filenames:

```
assets/videos/publishing-platform.mp4
assets/videos/seo-automation.mp4
assets/videos/ollar-studios.mp4
assets/videos/tindog.mp4
assets/videos/repohandoff-demo.mp4
```

The video buttons already point to these files. No JavaScript editing is needed. Without them, the project screenshots still render and a friendly file-missing note appears upon attempted playback. Videos are requested only after a click. Consider H.264 MP4 for broad compatibility and compress large videos before deploying.

## HistoricNation = one project, two demonstrations

The project gallery now contains four projects:

1. **HistoricNation** — the publishing platform, WordPress migration, and AI-assisted SEO automation (one integrated case study).
2. **RepoHandoff** — MIT-licensed developer productivity tool; public development candidate.
3. **Ollar Studios** — earlier web design example.
4. **TinDog** — responsive front-end exercise.

The workflow phrase 'From repetitive tasks to repeatable workflows' is now inside the HistoricNation card as an applied capability, not a separate project.

## Directory map

- `index.html` — semantic content, selected work, structured data.
- `css/styles.css` — layout, themes, responsive states.
- `js/main.js` — filters, nav, theme, video modal, copy-email.
- `assets/images/` — three authentic 1200 × 675 website WebPs and one 608 × 342 demo-frame WebP in `assets/images/screenshots/`.
- `assets/icons/favicon.svg` — included. No external icon directory needed.
- `assets/videos/` — add the five MP4s above.
- `assets/docs/ashish-technical-seo-cv.pdf` — the requested filename. Email is selectable plain text; only the adjacent envelope icon has a mailto link.

## Notes

- The 'Not just an audit. A way forward.' section now has explicit high-contrast colors in both themes.
- The decorative star separator is balanced with a star at the beginning of the marquee.
- The contact section has a single mailto CTA and a **Copy email** button; the email address is not displayed there as standalone text.
- The site does not invent dates or employment continuity. Provide accurate dates during screening and verification.
- Review your NCD.io job details, project claims and tool proficiency before sharing with recruiters.

## Quick QA checklist

- [ ] Add all five MP4s to `assets/videos/`; play each demo
- [ ] Confirm `ashish-technical-seo-cv.pdf` downloads and email links open correctly
- [ ] Check light and dark themes, mobile navigation, project filters and video modal
- [ ] Test email, LinkedIn and GitHub links
- [ ] Publish to GitHub Pages and verify the final URL

## Previous November 2026 usability update

- Back to top scrolls reliably to the document start (with a native anchor fallback).
- Contact no longer shows the email address as a large standalone line; the **Discuss an opportunity** mail button and **Copy email** action remain. Note that an email button still exposes its address in the page source; this is a display choice, not bot protection.
- HistoricNation's visual-overlay action now opens the project case study; its **Publishing platform** and **SEO automation** video actions remain unique and separate.
- Hero copy remains static: *Better websites. Built to be discovered.* This is clearer and more accessible than a rotating word effect for recruiters.
- The CV contains a selectable plain-text email address and a separately clickable envelope icon.
- **Real project images are included.** `index.html` references the three WebP files in `assets/images/screenshots/`. Keep those filenames and paths exactly when deploying.

## Fixed screenshots (21 November 2026)

The previous build still pointed at the placeholder SVG files even after screenshots were uploaded. This version updates all three `<img src>` attributes to the bundled WebP files; the obsolete project SVG placeholders are removed. Upload **the full extracted package contents to the repository root**, not an extra parent folder. On GitHub Pages, file paths are case-sensitive. After deployment, hard-refresh the page (Ctrl+Shift+R). If an image is missing, open its direct URL e.g. `https://ashishsalunke.github.io/resume/assets/images/screenshots/historicnation.webp` and confirm HTTP 200.

## Screenshot containment update (21 November 2026)

The featured HistoricNation screenshot is 16:9, but its desktop card has a taller media panel. The old CSS stretched the image to fill the card and used `object-fit: cover`, which clipped the screenshot's left and right content. The updated `css/styles.css` makes the screenshot an absolutely positioned, non-layout-contributing image with `object-fit: contain` and a quiet background in both light and dark themes. All three project images now remain visible in full; on narrow screens the media panel has enough room for its category badge and action button. The `SELECTED WORK` footnote also reflects that these are authentic screenshots, not placeholder illustrations.

To publish this update, replace `css/styles.css` and `index.html` with the files in this ZIP; other project assets are bundled as before. After deployment, refresh with Ctrl+Shift+R if your browser has cached the old stylesheet. No changes to your MP4 videos are necessary.

## RepoHandoff addition (3 December 2026)

HistoricNation remains the lead SEO case study. RepoHandoff appears second in its own Developer tools category; the Web design filter continues to show the two design examples. The GitHub link is public, and the demo uses the exact local filename above. The thumbnail is a cropped frame from the provided recording (no invented interface). Keep the original SEO PDF CV unchanged. The recording is not bundled; use a clean example repository to avoid displaying internal notes or private paths. The current public README describes a development candidate, not a production release; do not claim complete validation or security guarantees.
