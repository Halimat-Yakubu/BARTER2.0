<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/8e26d3bd-1122-469c-afd4-6848e0cac71a

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

# Barter — Trade Skills, Not Money

A responsive, static web application for **Barter**, a skill-exchange community where freelancers and students trade capabilities directly—backed by clear written contracts and zero course fees.

Built with **plain HTML, CSS, and vanilla JavaScript** (`index.html`, `styles.css`, and `app.js`), so it runs directly in any modern browser with no build step or framework dependencies required.

---

## Features

- **Dark & Light Theme Support**: Defaults to dark mode (`data-theme="dark"`) with an icon-only header toggle (`Sun` / `Moon`) that switches CSS custom properties cleanly across every section.
- **Hero & Example Trade Card**: Introduces the platform with an agreed $0 skill-swap summary card.
- **Why Barter (Story Breakdown Grid)**: Uniform visual cards contrasting traditional paywalled learning against direct skill-to-skill bartering.
- **Interactive Marketplace**:
  - Scrollable swap panels with custom trade summary art cards (`Offering` ↔ `Seeking`).
  - Full-height sticky desktop sidebar (`#sidebar`) with active-section highlighting via `IntersectionObserver` and a pinned `Need a hand? / Chat with us` support trigger.
- **Four-Step Workflow**: Clear step-by-step guide from profile setup to mutual completion review.
- **Category Explorer**: Filter listings across `All`, `Design`, `Tech`, `Art`, `Business`, and `Finance`, paired with live keyword search.
- **Interactive Modals**:
  - **Make a Barter / Propose Swap**: Pre-fills from Marketplace or Category cards, updates a live written contract preview as you type, and publishes new trades into the in-memory Marketplace and Category Explorer.
  - **Info Dialogs**: Interactive views for `Log in`, `About`, `Contact`, `FAQs`, `Trade contracts`, and `Chat with us`.
- **Responsive Design**:
  - Desktop (`> 1120px`), tablet (`768px–1120px`), and mobile (`<= 767px`) layouts.
  - Below `768px`, header navigation links and the Marketplace sidebar are hidden, while **Get started** and **Log in** move into the mobile hamburger menu.
- **Scroll Animations**: Smooth `IntersectionObserver`-driven `.fade-up` transitions with `prefers-reduced-motion` support.

---

## Project Structure

Core site files (all you need to run or host the website):

```text
├── index.html   # Semantic page structure, Google Fonts, and modal shells
├── styles.css   # Theme variables, typography, layout, animations, and breakpoints
└── app.js       # Sample data, DOM rendering, filtering, modals, and observers
```

_(The repository also includes `vite.config.ts` and `package.json` for optional Vite dev/build tooling.)_

---

## Typography & Color System

- **Fonts** (via Google Fonts):
  - **Rubik**: Body copy, hero `<h1>`, buttons, and form controls.
  - **Science Gothic**: Section headings (`<h2>`–`<h4>`), logo, and navigation/footer/sidebar links.
- **Color Tokens** (defined in `styles.css`):
  - **Dark**: `#0D171B` background, `#14232A` surface, `#EAF1F3` ink, `#4FB8BE` brand teal, `#E8A84B` accent amber.
  - **Light**: `#F6F8F9` background, `#FFFFFF` surface, `#13232B` ink, `#0E5A5F` brand teal, `#C9821A` accent amber.

---

## Running Locally

### Option 1: Open Directly (No Dependencies Required)

1. Download or copy `index.html`, `styles.css`, and `app.js` into the same folder.
2. Double-click `index.html` to open it in your browser, or open the folder in VS Code and start **Live Server**.

### Option 2: Run with Vite (Optional)

```bash
npm install
npm run dev
```

To create a production bundle in `dist/`:

```bash
npm run build
```

---

## Notes

- User sign-in, trade publishing, newsletter sign-up, and support messages run in client-side state for UI demonstration—no backend or external API keys are required.
