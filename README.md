# SehrliMaktab — Taqdimot studiyasi

A lightweight, browser-based Uzbek presentation generator demo.

## Run locally
Open `index.html` in a modern browser. An internet connection is needed to load the PowerPoint generation library and web fonts.

## Publish with GitHub Pages
1. Open the repository **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab and check that the `Deploy to GitHub Pages` workflow completes successfully.
4. The site will then be available at `https://pyrunofficial.github.io/testsite1/`.

## Current demo features
- Presentation topic, language, audience, slide count, and visual style inputs.
- Generates a structured slide outline in the browser.
- Exports a PowerPoint `.pptx` file using PptxGenJS.

## Important limitation
This is a front-end prototype. The outline is generated from built-in templates, not a live AI model. Real AI-generated, topic-researched slide content requires a secure backend and an AI API key. Never put a private API key in browser JavaScript or commit it to GitHub.
