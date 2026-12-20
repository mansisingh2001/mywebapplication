# Formula Sheet Builder

A clean, fast, offline-ready web application that helps students instantly generate organized, printable **Mathematics** and **Physics** formula sheets with plain-language explanations and SI unit variable definitions.

Built with semantic **HTML5**, modern **CSS3**, and vanilla **ES6+ JavaScript** — zero build step required, works directly in any modern browser, and runs 100% offline.

---

## Features

- **Subject Filtering & Smart Search**
  - Toggle between **All Chapters**, **Mathematics**, and **Physics**.
  - Case-insensitive, partial-name, and alias search (e.g., typing `"newton"`, `"ohm"`, `"ap"`, or `"trig"`).
  - Keyboard-navigable autocomplete dropdown (`↑`, `↓`, `Enter`, `Escape`).
  - Friendly validation messages with clickable chapter suggestions when input is empty or unmatched.
- **12 Pre-Loaded Study Chapters**
  - **Mathematics (6):** Quadratic Equations, Trigonometry, Coordinate Geometry, Arithmetic Progression, Differentiation (Basics), Probability (Basics).
  - **Physics (6):** Kinematics (Equations of Motion), Newton's Laws of Motion, Work Energy & Power, Gravitation, Electricity (Ohm's Law & Circuits), Optics (Mirror & Lens Formula).
- **Rich Formula Cards**
  - Grouped by sub-topic for effortless exam revision.
  - Clean math typography for expressions, plain-language explanations, structured variable definitions with SI units, and practical tips/conditions.
- **Sheet Management & Study Tools**
  - **Copy Formula** button on every card with confirmation feedback.
  - **Copy Sheet** button to export the entire chapter as plain text.
  - **In-Sheet Filter** to quickly find a specific formula inside a chapter.
  - **Add Custom Formula** form saved locally in `localStorage` (with delete support).
  - **Print / Save as PDF** optimized `@media print` stylesheet (hides navigation, search controls, and buttons for crisp A4/Letter output).
  - **Light & Dark Mode** toggle persisted in `localStorage`.
- **Accessibility & Security**
  - Responsive layout from `320px` mobile screens up to wide desktops.
  - WCAG-friendly contrast, skip link, keyboard focus indicators, and ARIA live announcements.
  - Zero raw `innerHTML` injection — all dynamic UI is safely constructed with `document.createElement` and `textContent`.

---

## Project Structure

```text
formula-sheet-builder/
├── index.html        # Semantic HTML5 layout and UI shell
├── style.css         # Responsive design system, dark mode, and print/PDF styles
├── formulas.js       # Organized Mathematics & Physics chapter dataset
├── app.js            # Search, validation, rendering, copy, print, and custom formulas
├── requirements.md   # Project requirements and specification document
├── .env.example      # Placeholder environment variables for future extensions
├── .gitignore        # Excludes secrets, logs, node_modules, build artifacts, and OS files
└── README.md         # Setup, usage, and customization guide
```

---

## Getting Started (Run Locally)

No package installation or build tools are required.

### Option 1: Open directly in your browser
1. Clone or download this repository.
2. Double-click `index.html` (or open it with Chrome, Edge, Firefox, or Safari).

### Option 2: Run with a local server (recommended)
- **VS Code Live Server:** Open the folder in VS Code, install the *Live Server* extension, right-click `index.html`, and select **Open with Live Server**.
- **Python (if installed):**
  ```bash
  python -m http.server 3000
  ```
  Then visit `http://localhost:3000`.
- **Node.js (if installed):**
  ```bash
  npx serve .
  ```

---

## Environment Variables

The MVP runs completely client-side with a local formula database, so **no API keys or secrets are needed**.

A `.env.example` file is included as a placeholder template for future backend or API integrations:

```bash
cp .env.example .env
```

Never commit `.env`, `.env.local`, or real API keys/tokens to Git.

---

## Adding New Chapters

Open `formulas.js` and append a new chapter object to `window.FORMULA_DATABASE`:

```javascript
{
  id: "phy-waves",
  subject: "Physics", // "Mathematics" or "Physics"
  chapter: "Waves & Sound",
  aliases: ["wave", "sound", "frequency", "wavelength"],
  summary: "Core wave equations relating speed, frequency, and wavelength.",
  subtopics: [
    {
      title: "Wave Basics",
      formulas: [
        {
          name: "Wave Speed Equation",
          expression: "v = f · λ",
          explanation: "Relates wave speed to its frequency and wavelength.",
          variables: [
            { symbol: "v", meaning: "Wave speed", unit: "m/s" },
            { symbol: "f", meaning: "Frequency", unit: "Hz" },
            { symbol: "λ", meaning: "Wavelength", unit: "m" }
          ],
          note: "Frequency stays constant when a wave crosses between media."
        }
      ]
    }
  ]
}
```

Save and refresh the browser — your new chapter automatically appears in the filter tabs, autocomplete search, quick-select chips, and library grid.

---

## Printing or Saving as PDF

1. Generate any chapter formula sheet.
2. Click **Print / Save PDF** (or press `Ctrl + P` / `⌘ + P`).
3. Choose **Save as PDF** as the destination for a clean, two-column revision sheet.

---

## License

MIT — feel free to use, study, and extend for your exam preparation.
