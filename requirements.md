# Formula Sheet Builder — Requirements Document

## 1. Project Overview

**Formula Sheet Builder** is a simple, beginner-friendly web application designed to help students quickly create organized study sheets for **Mathematics** and **Physics** chapters.

A student selects a subject (or types a chapter name), and the application generates a clean, structured formula sheet containing:
- Key formulas for that chapter
- Simple, easy-to-understand explanations of each formula
- Clear variable definitions (with standard units where applicable, especially for Physics)

The application will be built using beginner-friendly web technologies — **HTML**, **CSS**, and **JavaScript** — so it is easy to read, maintain, run directly in a web browser, and extend over time.

---

## 2. Problem Statement

Students studying Mathematics and Physics often spend a lot of time flipping through textbooks, notebooks, and websites just to gather all the formulas from a single chapter during exam revision. Scattered notes lead to:
- Missing important formulas or constants
- Forgetting what each symbol/variable represents or which unit to use
- Wasting revision time formatting notes instead of practicing problems
- Difficulty reviewing formulas quickly on a phone, tablet, or laptop

There is a need for a lightweight, easy-to-use tool where students can enter a chapter name and immediately get a neat, well-organized formula sheet in one place.

---

## 3. Objectives

1. **Speed up exam revision:** Let students generate a complete chapter formula sheet in seconds.
2. **Improve clarity:** Display every formula alongside a plain-language explanation and a clear list of variable definitions.
3. **Support core subjects:** Cover popular Mathematics and Physics chapters with accurate, organized formulas.
4. **Stay accessible and simple:** Use clean HTML, CSS, and JavaScript so the app works smoothly on any modern browser without complex setup.
5. **Enable easy saving and printing:** Allow students to print their formula sheet or save it as a PDF using the browser's built-in print feature.
6. **Keep the interface beginner-friendly:** Design a responsive, clutter-free layout that works well on both desktop and mobile screens.

---

## 4. Functional Requirements

Functional requirements describe **what** the application must do.

### 4.1 Subject & Chapter Input
- The user can select a subject (**Mathematics** or **Physics**) or search across both.
- The user can type a chapter name into a search/input box (for example: *Kinematics*, *Quadratic Equations*, *Newton's Laws of Motion*, *Trigonometry*).
- Provide auto-suggestions or a quick-select dropdown/list of available chapters so students can pick chapters without guessing exact names.
- Matching should be **case-insensitive** and support **partial names** (e.g., typing `"newton"` matches `"Newton's Laws of Motion"`).

### 4.2 Input Validation & Error Handling
- If the user clicks **Generate** with an empty input, display a friendly validation message asking them to enter or select a chapter name.
- If the entered chapter is not found in the database, display a helpful message along with suggestions for supported chapters.
- Trim extra spaces and handle special characters safely.

### 4.3 Formula Sheet Generation
- Dynamically display the generated formula sheet on the page without reloading.
- Show the **subject name**, **chapter title**, and a brief **chapter summary**.
- Group formulas into clear cards or sections (e.g., by sub-topic when a chapter has many formulas).
- Each formula entry must display:
  - **Formula Name** (e.g., *Quadratic Formula*, *Second Law of Motion*)
  - **Formula Expression** (formatted cleanly with superscripts/subscripts or readable math symbols)
  - **Explanation** (short description of what it means and when to use it)
  - **Variable Definitions** (each symbol, its meaning, and SI unit where applicable)
  - **Optional Note / Tip** (common mistake or condition, such as `a ≠ 0`)

### 4.4 Sheet Management Actions
- **Copy Formula:** Allow copying an individual formula to the clipboard with a brief confirmation message.
- **Print / Save as PDF:** Provide a button that opens the browser's print dialog with a clean, print-friendly layout (hiding search controls and buttons).
- **Clear / Reset:** Allow the user to clear the current sheet and start a new search.
- **Add Custom Formula (Optional Enhancement):** Allow students to add their own formula entry to the current sheet during a session (or save it in `localStorage`).

### 4.5 Navigation & Discovery
- Display a quick list or chips of popular chapters on the home view so new users can test the app with one click.
- Include a simple filter or toggle between **Mathematics**, **Physics**, and **All Chapters**.

### 4.6 Initial Sample Chapter Coverage (MVP)
- **Mathematics:** Quadratic Equations, Trigonometry, Coordinate Geometry, Arithmetic Progression, Differentiation (Basics), Probability (Basics).
- **Physics:** Kinematics (Equations of Motion), Newton's Laws of Motion, Work Energy & Power, Gravitation, Electricity (Ohm's Law & Circuits), Optics (Mirror & Lens Formula).

---

## 5. Non-Functional Requirements

Non-functional requirements describe **how well** the application should perform.

1. **Usability:** Simple, intuitive layout with clear labels, readable typography, and zero learning curve for students.
2. **Performance:** Formula sheets should generate almost instantaneously (under 1 second) using local JavaScript data.
3. **Responsiveness:** Must adapt cleanly to desktops, laptops, tablets, and mobile phones (screen widths from 320px and up).
4. **Compatibility:** Must work properly in modern versions of Google Chrome, Microsoft Edge, Mozilla Firefox, and Safari.
5. **Maintainability:** Separate structure (`index.html`), styling (`style.css`), logic (`app.js`), and formula data (`formulas.js`) so adding new chapters is easy for beginners.
6. **Accessibility:** Good color contrast, keyboard-friendly inputs and buttons, semantic HTML tags, and legible font sizes (minimum 16px body text).
7. **Reliability:** Gracefully handle empty inputs, unknown chapter names, and missing optional fields without breaking the UI.
8. **Security:** Do not use unsafe HTML injection (`innerHTML` with raw user input), do not hardcode API keys/secrets, and sanitize/escape displayed text.
9. **Offline Capability (Bonus):** Because the core formula database lives locally in JavaScript, the app works offline once opened (no backend required for the MVP).

---

## 6. Hardware Requirements

Because this is a lightweight client-side web application, it has minimal hardware needs.

### Minimum (for users & development)
- **Processor:** Dual-core CPU (1.5 GHz or higher)
- **RAM:** 2 GB
- **Storage:** At least 100 MB free disk space (for project files and browser cache)
- **Display:** 320 × 568 (mobile) or 1024 × 768 (desktop)
- **Input:** Keyboard and mouse/touchscreen
- **Internet:** Not required to run the core app offline; required only for installing tools, loading optional web fonts, or pushing code to GitHub

### Recommended (for comfortable development)
- **Processor:** Quad-core CPU (Intel i3 / Ryzen 3 or better)
- **RAM:** 4 GB to 8 GB
- **Storage:** 500 MB free disk space
- **Display:** 1280 × 720 (HD) or 1920 × 1080 (Full HD)

---

## 7. Software Requirements

### For Running the Application
- **Operating System:** Windows 10/11, macOS, Linux, Android, or iOS
- **Web Browser:** Any modern browser (Google Chrome, Microsoft Edge, Firefox, or Safari)

### For Developing the Application
- **Core Technologies:**
  - **HTML5** — Page structure, semantic tags, forms, and formula sheet layout
  - **CSS3** — Styling, responsive layout (Flexbox/Grid), and print-friendly styles (`@media print`)
  - **JavaScript (ES6+)** — Chapter search, validation, dynamic formula rendering, copy/print/reset actions, and structured formula data
- **Code Editor:** Visual Studio Code (recommended) or any plain-text editor
- **Version Control:** Git (for tracking changes) and a GitHub account (for hosting the repository)
- **Optional Tools:**
  - VS Code **Live Server** extension (for auto-refreshing while coding)
  - Web browser Developer Tools (built into Chrome/Edge/Firefox for debugging)
  - Node.js / npm (only needed later if upgrading to a build tool or framework)

---

## 8. Expected Output

When the project is implemented, the final deliverable will include:

1. **A Working Web Application** with the following files:
   - `index.html` — Main user interface
   - `style.css` — Responsive styling and print stylesheet
   - `formulas.js` — Organized Mathematics and Physics chapter dataset
   - `app.js` — Search, validation, rendering, and interactive features
   - `README.md` — Clear instructions on how to open, use, and extend the project
   - `.gitignore` — Excludes OS files, editor folders, logs, and environment files
   - `.env.example` — Placeholder configuration file (if external APIs/config are added later)

2. **Sample User Output (Generated Formula Sheet):**
   When a student enters a chapter such as **"Kinematics"**, the page displays a neat, printable sheet similar to:

   > **Subject:** Physics  
   > **Chapter:** Kinematics (Equations of Motion)  
   > **Overview:** Equations describing motion of an object moving with constant acceleration.
   >
   > **1. First Equation of Motion**  
   > `v = u + at`  
   > *Explanation:* Relates final velocity to initial velocity, acceleration, and time.  
   > *Variables:*  
   > - `v` — Final velocity (m/s)  
   > - `u` — Initial velocity (m/s)  
   > - `a` — Constant acceleration (m/s²)  
   > - `t` — Time taken (s)

3. **Additional Expected Outcomes:**
   - Instant, error-free switching between chapters.
   - Clean printed/PDF version of any generated formula sheet.
   - Beginner-friendly, well-commented code that is easy to study and expand with more chapters.
   - Proper Git repository with no secrets or tokens committed.

---

## 9. Planned Project Flow

```text
Student opens app
      ↓
Selects subject or types chapter name
      ↓
Clicks "Generate Sheet" (or picks a quick-select chip)
      ↓
Input is validated
      ├── Invalid / Not found → Show friendly message + chapter suggestions
      └── Valid match         → Render organized formula cards
                                     ↓
                     Student can read, copy, print/save PDF, or reset
```

---

## 10. Open Decisions Before Coding

1. **Tech Stack Confirmation:** Proceed with plain **HTML, CSS, and JavaScript** (as requested for beginners), or switch to a modern framework (such as React/Next.js + Tailwind)?
2. **Scope Confirmation:** Start with the offline local formula dataset (MVP), and optionally add features like custom formula saving (`localStorage`) or dark mode?
3. **GitHub Push:** Confirm the target repository (`https://github.com/mansisingh2001/mywebapplication.git`) and provide a valid credential method (recommended: GitHub CLI or a freshly rotated token) only after the app is built and verified.
