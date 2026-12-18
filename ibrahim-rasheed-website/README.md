# Ibrahim Rasheed: Personal Website

My personal portfolio site: experience, projects, skills, and leadership.
Plain **HTML, CSS, and JavaScript**: no build step, no frameworks, nothing to install.

```
ibrahim-rasheed-website/
├── index.html          ← all page content (edit text here)
├── css/style.css       ← all styling (colors live at the top in :root)
├── js/main.js          ← menu, dark/light toggle, scroll effects, typing effect
├── assets/             ← favicon, and later your resume PDF / headshot
├── .vscode/            ← recommends the Live Server extension
└── .nojekyll           ← tells GitHub Pages to serve files as-is
```

---

## 1. Run it locally in VS Code (live reload)

1. Open VS Code → **File → Open Folder…** → pick `ibrahim-rasheed-website`.
2. VS Code will suggest the **Live Server** extension (by Ritwick Dey). Click **Install**.
   (Or search "Live Server" in the Extensions panel, `Ctrl+Shift+X` / `Cmd+Shift+X`.)
3. Open `index.html`, then click **Go Live** in the bottom-right status bar
   (or right-click `index.html` → **Open with Live Server**).
4. Your browser opens at `http://127.0.0.1:5500`. Every time you save a file, the page reloads.

No VS Code? Just double-click `index.html` to open it in a browser.

---

## 2. Put it on GitHub

### Option A: GitHub Desktop or VS Code (no terminal)
1. In VS Code, click the **Source Control** icon in the left bar → **Publish to GitHub**.
2. Choose **public** (needed for free GitHub Pages) and name the repo.
   Tip: naming it `YOUR-USERNAME.github.io` gives you the URL `https://YOUR-USERNAME.github.io`.

### Option B: terminal
Create an empty repo on github.com first (no README), then in the VS Code terminal (`` Ctrl+` ``):

```bash
git init
git add .
git commit -m "Initial commit: personal website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

After that, each update is:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

---

## 3. Publish it free with GitHub Pages

1. On github.com, open your repo → **Settings → Pages**.
2. Under **Build and deployment**, set **Source: Deploy from a branch**,
   **Branch: `main`**, folder **`/ (root)`**, then **Save**.
3. Wait a minute or two. Your site will be live at:
   - `https://YOUR-USERNAME.github.io` if the repo is named `YOUR-USERNAME.github.io`, or
   - `https://YOUR-USERNAME.github.io/YOUR-REPO/` otherwise.
4. Every `git push` updates the live site automatically.

Put that URL on your resume and LinkedIn.

---

## 4. Common edits

| I want to… | Where |
|---|---|
| Change any text | `index.html`; each section has a comment header like `<!-- ============ PROJECTS ============ -->` |
| Change the rotating phrases in the hero | `data-words="…"` on the `.typed` span in `index.html` (separate with `\|`) |
| Change colors | top of `css/style.css` (`--accent`, `--accent-2`, `--bg`, …), for both dark and light themes |
| Add a job | copy one `<article class="job">…</article>` block in Experience |
| Add a project | copy one `<article class="project">…</article>` block in Projects |
| Add a GitHub link to a project | uncomment the `project__links` block inside the featured project |
| Add a resume download | save it as `assets/resume.pdf`, then uncomment the Resume button in Contact |
| Add a GitHub profile link | add another `<a class="btn btn--ghost">` next to LinkedIn in Contact |

---

## 5. Ideas for later
- Add a headshot to the About section.
- Publish the AI Helpdesk project on GitHub and link it.
- Add the AI Resume Reviewer project once it has details.
- Buy a custom domain (e.g. `ibrahimrasheed.dev`) and connect it in **Settings → Pages → Custom domain**.
