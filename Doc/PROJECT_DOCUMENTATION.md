# Classical Cipher — Project Documentation & Engineering Standards

**Project Type:** Educational Front-End Web Application  
**Version:** 2.1  

---

## 1. Project Overview

**Classical Cipher** is an educational, front-end-only web application designed to demonstrate and explain two foundational classical cryptography algorithms: **Caesar Cipher** and **Vigenère Cipher**.

The application enables students and users to:
- Encrypt and decrypt custom text interactively.
- Inspect character-by-character transformation steps and modular arithmetic calculations.
- Visualize repeating keyword alignment in Vigenère Cipher.
- Study formal mathematical definitions and worked examples.
- Run automated in-browser test suites verifying both algorithms.

### Core Philosophy
> Keep the implementation simple, the algorithms mathematically accurate, the architecture modular, and the educational explanations clear.

---

## 2. Technology Stack & Technical Constraints

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic structure across all six pages |
| **CSS3** | Single unified stylesheet (`css/style.css`) with responsive layout |
| **Vanilla JavaScript (ES6+)** | Encryption logic, validation, step generation, UI binding, and testing |
| **ES Modules (`import` / `export`)** | Clean modular separation in the browser |
| **Git & GitHub** | Branch-based collaboration and Pull Request code reviews |
| **VS Code + Live Server** | Local development server for ES Modules |
| **GitHub Pages** | Static front-end deployment |

### Strict Technical Constraints
- **Front-End Only:** No backend server, no database, no authentication, and no cloud storage.
- **Zero External Dependencies:** No CSS frameworks (e.g., Bootstrap, Tailwind), no JS frameworks/libraries (e.g., React, jQuery), and no external APIs.
- **Browser-Native Modules:** Must use standard ES Modules (`<script type="module">`) with relative paths (`./`). CommonJS (`require` / `module.exports`) is strictly prohibited.

---

## 3. Project Directory Architecture

```text
classical-cipher/
├── index.html          # Home page: project overview & algorithm selection
├── caesar.html         # Caesar Cipher interactive tool & transformation table
├── vigenere.html       # Vigenère Cipher interactive tool, key stream & table
├── algorithms.html     # Mathematical formulas & worked examples
├── tests.html          # Automated browser test runner (10 test cases)
├── about.html          # Course, university, technologies & team details
├── css/
│   └── style.css       # Single unified stylesheet for all pages
└── js/
    ├── caesar.js       # Pure Caesar Cipher logic (encrypt, decrypt, validate, steps)
    ├── vigenere.js     # Pure Vigenère Cipher logic (encrypt, decrypt, validate, steps)
    ├── ui.js           # Shared DOM interaction, counters, validation UI & rendering
    └── tests.js        # Automated test definitions & DOM results renderer
```

### Architectural Principles
1. **Strict Separation of Concerns:**
   - `js/caesar.js` and `js/vigenere.js` must contain **pure logic only**. They must never access `document`, `window`, or generate HTML strings.
   - `js/ui.js` handles all DOM queries, event listeners, error banner updates, character counters, repeating-key visualization, and HTML table rendering.
2. **Single Stylesheet:**
   - All visual rules, CSS custom properties (variables), layout grids, and responsive breakpoints live inside `css/style.css`.
3. **Relative Paths:**
   - All asset links (`css/style.css`, `js/*.js`, and page links) must use relative paths so the app runs identically on Live Server and GitHub Pages subpaths.

---

## 4. Cryptography Rules & Specifications

### 4.1 General Character Handling Rules (Both Ciphers)
- **Processed Characters:** English letters only (`A–Z` and `a–z`).
- **Case Preservation:** Uppercase letters remain uppercase (`A–Z`); lowercase letters remain lowercase (`a–z`).
- **Passthrough Characters:** Spaces, punctuation marks, digits (`0–9`), newlines, and non-English characters (e.g., Arabic) must remain unchanged in their exact original positions.
- **Transformation Table Filtering:** Only processed English letters (`A–Z` and `a–z`) are displayed as rows in the step-by-step transformation table.
- **Vigenère Key Index Rule:** Non-English characters, spaces, digits, and punctuation **must not** advance or consume characters from the Vigenère keyword.

### 4.2 Mathematical Definitions

#### Caesar Cipher
Let $x \in \{0, 1, \dots, 25\}$ be the zero-based alphabetical index of an English letter (`A/a = 0`, ..., `Z/z = 25`), and let $k \in \{0, 1, \dots, 25\}$ be the integer shift key:
- **Encryption:** $E(x) = (x + k) \bmod 26$
- **Decryption:** $D(x) = (x - k + 26) \bmod 26$

#### Vigenère Cipher
Let $P(i)$ be the alphabetical index of the $i$-th English letter in the plaintext, and let $K(i)$ be the alphabetical index of the corresponding repeating keyword letter:
- **Encryption:** $E(i) = (P(i) + K(i)) \bmod 26$
- **Decryption:** $D(i) = (C(i) - K(i) + 26) \bmod 26$

---

## 5. Unified JavaScript Module Contract

Both `js/caesar.js` and `js/vigenere.js` must export the exact same four functions with identical signatures and return shapes:

```javascript
/**
 * Validates the input text and cipher key.
 * @param {string} text - Input text (may be empty depending on UI context).
 * @param {number|string} key - Shift integer (0-25) for Caesar, or alphabetic string for Vigenère.
 * @returns {{ valid: boolean, error?: string }}
 */
export function validate(text, key) {}

/**
 * Encrypts plaintext using the provided key.
 * Throws an Error with a clear message if validation fails.
 * @param {string} text
 * @param {number|string} key
 * @returns {string}
 */
export function encrypt(text, key) {}

/**
 * Decrypts ciphertext using the provided key.
 * Throws an Error with a clear message if validation fails.
 * @param {string} text
 * @param {number|string} key
 * @returns {string}
 */
export function decrypt(text, key) {}

/**
 * Generates step-by-step transformation data for English letters only.
 * @param {string} text
 * @param {number|string} key
 * @param {'encrypt' | 'decrypt'} mode
 * @returns {Array<{
 *   step: number,
 *   char: string,
 *   inputIndex: number,
 *   keyChar: string | null,
 *   shift: number,
 *   resultIndex: number,
 *   outputChar: string
 * }>}
 */
export function steps(text, key, mode) {}
```

### Key Validation Rules
- **Caesar Key:** Must be an integer where `Number.isInteger(key) && key >= 0 && key <= 25`. Reject `NaN`, floats (e.g., `3.5`), negative numbers, numbers `> 25`, and empty/non-numeric values.
- **Vigenère Key:** Must be a non-empty string matching `/^[a-zA-Z]+$/`. Reject empty strings, spaces, digits, and special characters.

---

## 6. Page-by-Page Functional Requirements

1. **`index.html` (Home):**
   - Consistent navigation bar and footer.
   - Project introduction and quick-launch cards/buttons to `caesar.html` and `vigenere.html`.
2. **`caesar.html` (Caesar Tool):**
   - Text input (`textarea`), numeric shift key (`0–25`), `Encrypt`, `Decrypt`, and `Clear` buttons.
   - Live character counter, validation error container, output display, and transformation table.
3. **`vigenere.html` (Vigenère Tool):**
   - Text input (`textarea`), alphabetic keyword input, `Encrypt`, `Decrypt`, and `Clear` buttons.
   - Live character counter, validation error container, output display, repeating keyword alignment visualization, and transformation table.
4. **`algorithms.html` (Algorithms Reference):**
   - Explanations, formal formulas, and worked step-by-step tables for `HELLO` (key `3`) in Caesar and `ATTACK` (key `LEMON`) in Vigenère.
5. **`tests.html` (Automated Tests):**
   - Executes **5 automated test cases for Caesar** and **5 automated test cases for Vigenère** (10 total) directly against `js/caesar.js` and `js/vigenere.js`.
   - Displays `Test Name`, `Input`, `Key`, `Expected`, `Actual`, and `PASS` / `FAIL` status badges.
6. **`about.html` (About):**
   - Displays project title, purpose, course name, university, instructor, all 4 team members with roles, and technologies used.

---

## 7. Team Development Rules & Git Workflow

### 7.1 Coding Standards
- **Language:** All code identifiers, comments, UI labels, error messages, and documentation must be written in clear English.
- **Formatting:** Use 2 spaces for indentation, semicolons consistently, and meaningful variable/function names (`camelCase` for JS, `kebab-case` for HTML IDs/classes).
- **Safe Modulo Arithmetic:** Always normalize negative differences before applying modulo 26: `((value % 26) + 26) % 26`.
- **No Dead Code:** Remove `console.log` debugging statements and unused files before opening a Pull Request.
---

## 8. Definition of Done (Completion Criteria)

- [ ] All six HTML pages load cleanly without broken links or missing assets.
- [ ] Single stylesheet `css/style.css` styles all pages consistently and responds cleanly on desktop and mobile viewports.
- [ ] Both `js/caesar.js` and `js/vigenere.js` implement the exact unified ES Module contract.
- [ ] Uppercase, lowercase, spaces, digits, punctuation, and non-English characters are preserved accurately.
- [ ] Invalid keys block execution and display clear, user-friendly error messages.
- [ ] Character counters, repeating-key visualization (Vigenère), and transformation tables render accurately.
- [ ] All 10 automated tests on `tests.html` execute the real cipher modules and pass (`PASS`).
- [ ] Repository is deployed on GitHub Pages and verified end-to-end.
```

You can save this directly as `PROJECT_DOCUMENTATION.md` in the root of your GitHub repository so the entire team can reference the architecture, unified function signatures, and Git workflow rules.