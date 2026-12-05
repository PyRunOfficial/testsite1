# SehrliMaktab — Taqdimot studiyasi

This repository currently contains the original lightweight browser-based presentation prototype.

## Existing site

The root `index.html`, `app.js`, and `style.css` are published through GitHub Pages. Open the repository's **Settings → Pages** and choose **GitHub Actions** as the deployment source.

## New AI presentation studio

The expanded React + Express AI Studio has been prepared as a separate source package in this ChatGPT conversation. It includes the editor, local project saving, editable PPTX export, demo mode, and optional server-side OpenAI integration.

The new source package is not yet unpacked into this repository. Its backend must be deployed separately from GitHub Pages before live AI generation can work.

## Security

Never put an OpenAI API key in frontend code, a `VITE_*` variable, or a public repository.
