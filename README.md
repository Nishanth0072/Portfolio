# Suwin J — Portfolio

Personal portfolio website for **Suwin J** (`B.E. AI & ML`, Muthayammal Engineering College). Built with clean, dependency-free HTML, CSS, and JavaScript so it opens anywhere and deploys in seconds.

## Structure

- `index.html` — Semantic page layout and interactive case-study drawer
- `styles.css` — Responsive design system (warm architectural paper light theme + midnight petrol dark theme)
- `data.js` — **Single file to edit** for your bio, links, graduation year, projects, coursework, and milestones
- `script.js` — Rendering, filtering, theme toggle, interactive neural-contour canvas, case-study modal, email composer, and clipboard copy
- `assets/suwin-portrait.png` — Transparent-background portrait extracted from your uploaded photo

## Preview Locally

You can double-click `index.html` directly, or serve it with Python:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Customize Your Details

Open [`data.js`](data.js) and update:

1. **Optional profile fields** (`identity.batch`, `identity.cgpa`, `identity.availability`).
2. **Social & resume links** (`links.github`, `links.linkedin`, `links.resume`, `links.kaggle`). Empty strings are automatically hidden.
3. **Your real projects**: replace each starter entry in `projects`, fill in `repoUrl` / `demoUrl`, and change `isTemplate: true` to `isTemplate: false`. Once no project is marked `isTemplate: true`, the blueprint notice hides automatically.
4. **Milestones / certifications**: add entries to the `milestones` array using the commented example right above it.

## Deploy for Free

- **GitHub Pages**: Push this folder to a GitHub repo and enable *Settings → Pages → Deploy from branch (`main` / root)*.
- **Netlify Drop**: Drag and drop the `d:\portfolio` folder onto Netlify Drop.
- **Vercel**: Import the GitHub repository with no build command needed.
