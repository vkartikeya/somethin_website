# Charcoal Fine Dining & Cafe — Varanasi

Static, GitHub Pages–ready website for **Charcoal Fine Dining** (Hotel Sarin Inn Heritage, Sigra, Varanasi).

## Project Structure
- `index.html` — Semantic single-page site with JSON-LD `Restaurant` schema
- `css/styles.css` — Responsive design system using Charcoal's obsidian navy & gold palette
- `js/main.js` — Interactive WhatsApp booking bar, guest stepper, menu category tabs, gallery filter + lightbox, FAQ accordion, and scroll reveals
- `assets/favicon.svg` — Custom Charcoal monogram emblem
- `assets/images/` — Locally bundled, watermark-free real restaurant & dish photographs
- `.nojekyll` — Ensures GitHub Pages serves static assets directly without Jekyll processing
- `DESIGN_SPEC.md` — Color, typography, layout, and interaction blueprint

## Deploying to GitHub Pages
1. Create a GitHub repository and push the contents of this folder to the `main` branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Your site will be live at `https://<your-username>.github.io/<your-repo-name>/` (or your custom domain). All asset URLs are relative (`./`), so it works on both root and subpath deployments.
