# AI Ethics Academy & Interactive Lab

**Understand AI. Explore Ethics. Build Responsible Intelligence.**

A static, responsive learning platform for introductory AI ethics. It uses HTML, CSS, and vanilla JavaScript and is designed for GitHub Pages. The lab contains fictional teaching simulations; they are not real AI systems. Both supplied lecture PDFs are included and linked. Lecture explanations, objectives, examples, and revision summaries are derived from the supplied slides and are identified as slide-based material.

## Run locally

For full client side navigation during local review, serve this folder with a static file server such as `python -m http.server 8000`, then open `http://localhost:8000`. No build step, application backend, account, or database is needed.

## GitHub Pages deployment

1. Create an empty repository on GitHub. In this project folder, initialize and push the site (replace the remote URL with your repository):

   ```sh
   git init -b main
   git add .
   git commit -m "Build AI Ethics Academy"
   git remote add origin https://github.com/<owner>/<repository>.git
   git push -u origin main
   ```

2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and the repository root (`/`) as the folder, then save.
4. Wait for deployment to finish and open the published URL. Internal links and assets use relative paths and support a repository subpath.

## Project map

- `index.html` — homepage entry point.
- `pages/` — academy, lecture, lab, quiz, dashboard, glossary, and about pages.
- `css/` — shared design tokens, components, themes, motion, and responsive rules.
- `js/` — translations, temporary session state, theme, language, navigation, and application rendering.
- `data/` — slide-derived lecture explanations and question bank, glossary, and fictional ethical scenarios.
- `assets/documents/` — the supplied `lecture-01.pdf` and `lecture-02.pdf` course files.

## Privacy and content

The site does not use local/session storage, cookies, IndexedDB, a backend, or authentication. Theme, language, quiz answers, and dashboard activity are held in JavaScript memory and reset when the page is reloaded. Quiz questions are original learning checks based on topics present in the supplied slides; they are not official professor-authored questions. Lecture objectives are explicitly derived from the slide content. The included PDFs are served from `assets/documents/`.

## Accessibility

Semantic page regions, keyboard-operable controls, visible focus, English LTR and Arabic RTL direction, responsive layouts, and reduced-motion support are included.
