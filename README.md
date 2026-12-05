# SehrliMaktab — Taqdimot studiyasi

A lightweight, browser-based Uzbek presentation generator demo.

## Run locally
Open `index.html` in a modern browser. An internet connection is needed to load the PowerPoint generation library and web fonts.

## Publish with GitHub Pages
1. Open the repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then Save.
4. Wait for GitHub Pages to publish the site.

## Current demo features
- Presentation topic, language, audience, slide count, and visual style inputs.
- Generates a structured slide outline in the browser.
- Exports a PowerPoint `.pptx` file using PptxGenJS.

## Important limitation
This is a front-end prototype. The outline is generated from built-in templates, not a live AI model. Real AI-generated, topic-researched slide content requires a secure backend and an AI API key. Never put a private API key in browser JavaScript or commit it to GitHub.
