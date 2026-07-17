# Obadiah Hebrew–Tamil Interlinear

A static GitHub Pages reader generated from the checked translationCore Obadiah project.

## Features

- Final Tamil verse text from `oba.usfm`
- Hebrew UHB tokens in right-to-left display
- Hebrew–Tamil word/phrase alignment
- Strong’s numbers, lemmas, and morphology
- Verse-by-verse translation review comments
- Search and verse filtering
- Responsive and printable layout
- No server, framework, package manager, or external JavaScript dependency

## Publish with GitHub Pages

1. Create a new GitHub repository, for example `obadiah-interlinear`.
2. Upload **the contents of this folder** to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/(root)`, then save.
6. The site URL will normally be `https://YOUR-USERNAME.github.io/obadiah-interlinear/`.

## Test locally

Run a local web server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

The site can also be previewed by opening `index.html` directly. The JSON file is retained for reuse, while the browser loads the equivalent JavaScript data bundle.

## Data and licensing

The site is distributed under CC BY-SA 4.0, matching the included project license. Keep `LICENSE.md` and the attribution in the website footer. Verify that you have authority to publicly publish the Tamil translation and any project-specific content.

## Important

This website is a publication/reading layer. The translationCore project remains the authoritative source for checking records and future edits. Regenerate `data/obadiah.json` when the translation or alignment changes.
