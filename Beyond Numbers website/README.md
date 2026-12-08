# Beyond Numbers — Boyang Chen

Personal website. Plain HTML/CSS/JS, no build step needed to host it.

## Put it online with GitHub Pages (free)
1. Create a GitHub account, then a **public** repository named `USERNAME.github.io` (use your own username).
2. Upload everything in this folder (keep the `assets/` and `writing/` folders).
3. Repository → Settings → Pages → Source: *Deploy from a branch*, Branch: `main`, folder `/ (root)`.
4. After a minute the site is live at `https://USERNAME.github.io`.

## Replacing placeholders
- Grey boxes marked `[...]` are photo placeholders: put images in `assets/img/` and swap the `<div class="ph">` for `<img src="..." alt="...">`.
- Capstone status line on the home page: `[method · fieldwork · findings]`.
- Résumé: add `resume.pdf` here and change the "RÉSUMÉ ON REQUEST" button to link to it.

Articles live in `writing/`. The pages are generated from `articles.py` + `build.py` (kept outside this folder), so ask Claude to rebuild if you add a post.
