# IYI Test Website

Small static site for local testing and GitHub demos.

How to run locally (WAMP):

1. Place this project folder inside `C:\wamp64\www` (you already have it at `IYI`).
2. Open http://localhost/IYI/public/index.html in your browser.

Quick Git commands to publish to GitHub:

```bash
git init
git add .
git commit -m "Initial site"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Notes:
- GitHub Pages can serve static sites. You can either push this repo and enable Pages from the `main` branch (set source to `/ (root)` after moving files) or use a `gh-pages` workflow.
