<div align="center">

# Web Development Practical

**Five Unit-Wise Web Projects Built with Semantic HTML5, Modern CSS3, and Vanilla JavaScript**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-2ea44f?style=for-the-badge&logo=github&logoColor=white)](https://adi-naryn.github.io/Web-development-practical/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](./index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](./style.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](./script.js)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](./LICENSE)

[Submission Info](#submission-info) · [Projects](#projects) · [Preview](#preview) · [Tech Stack](#tech-stack) · [Structure](#project-structure) · [Run Locally](#run-locally)

</div>

---

## About

This repository houses all **five unit-wise practical projects** developed for the **Web Development Laboratory (`RU-100-01-00002-V2`, Set B)** at **Rungta International Skills University, Bhilai**.

Each project targets a distinct layer of front-end development—progressing from core HTML5 document structure and validated forms to responsive CSS layouts, interactive JavaScript DOM logic, and live static hosting via GitHub Pages. Everything is built from scratch using standard web APIs with no external frameworks or dependencies.

---

## Submission Info

| Field | Details |
| :--- | :--- |
| **Student Name** | **Aditya Narayan Singh** |
| **ERP / RU ID** | `RU-26-00436` |
| **Program** | B.Tech CSE (AI & ML) in association with IBM |
| **Course** | Web Development: HTML, CSS, and JavaScript |
| **Course Code** | `RU-100-01-00002-V2` (Practical Set B) |
| **Institution** | School of Computer Science & Engineering, Rungta International Skills University, Bhilai |
| **Email** | [aditya.narayan.singh@rungta.org](mailto:aditya.narayan.singh@rungta.org) |
| **Live Deployment** | [adi-naryn.github.io/Web-development-practical](https://adi-naryn.github.io/Web-development-practical/) |

---

## Projects

### 01 · Simple Travel Information Webpage
> **Unit 1 — HTML Fundamentals**

A foundational HTML5 webpage dedicated to showcasing a tourist destination with clean semantic hierarchy and text formatting.

- Valid HTML5 document structure with `<head>`, `<title>`, and semantic body hierarchy.
- Main destination heading paired with two structured descriptive paragraphs.
- Unordered list (`<ul>`) highlighting three key places to visit.
- Deliberate use of heading levels (`<h1>`–`<h3>`), line breaks (`<br>`), horizontal rules (`<hr>`), and inline formatting tags (`<strong>`, `<em>`, etc.).
- Inline HTML comments documenting the webpage's purpose and structure.

---

### 02 · Online Event Registration Page
> **Unit 2 — HTML5 Web Page Development**

An interactive college event registration form built with native HTML5 input controls and client-side validation.

- Event overview header with a brief introduction to the college event.
- Structured `<form>` collecting **Participant Name**, **Email**, **Phone Number**, and **Date of Birth** using appropriate HTML5 input types (`text`, `email`, `tel`, `date`).
- Accessible `<label>` bindings and `required` attribute validation across mandatory fields.
- Event category selection implemented with radio buttons / dropdown controls.
- Terms & Conditions acceptance checkbox paired with functional **Submit** and **Reset** controls.

---

### 03 · Responsive College Course Page
> **Unit 3 — CSS**

A responsive multi-card course showcase styled entirely via an external stylesheet (`style.css`).

- Displays three distinct course information sections styled with cohesive typography, color palettes, and backgrounds.
- Box Model layout control using consistent borders, margins, padding, and responsive widths.
- Structured multi-column layout built with **CSS Flexbox / Grid**.
- Interactive `:hover` pseudo-class transitions on links and course sections.
- Responsive `@media` queries adapting the layout cleanly for mobile and smaller viewports.

---

### 04 · Interactive Simple Calculator
> **Unit 4 — JavaScript Fundamentals**

A browser-based calculator powered by modular Vanilla JavaScript (`script.js`) and dynamic DOM rendering.

- Dual numeric input fields accepting user-entered operands.
- Dedicated operation controls for **Addition**, **Subtraction**, **Multiplication**, and **Division**.
- Separate, modular JavaScript functions for each arithmetic operation.
- Conditional edge-case handling to catch and prevent **division by zero**.
- Event delegation/handling via `addEventListener()` with real-time result output rendered directly to the page via DOM methods.

---

### 05 · College Event Website (GitHub Pages)
> **Unit 5 — Web Hosting and Deployment**

A complete, publicly hosted college event showcase combining structured HTML, responsive CSS, visual media, and live deployment.

- Full event showcase covering **event name**, **date**, **venue**, **schedule**, and **contact details**.
- Integrated visual assets (`event-banner.png` and `venue.png`) paired with clean layout styling.
- Version-controlled with Git and deployed live on **GitHub Pages** from the `main` branch.
- Verified across navigation links, rendered images, and responsive page layout on the live URL.

---

## Preview

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./event-banner.png" alt="College Event Banner" width="100%" />
      <br />
      <sub><strong>Event Banner</strong> · <code>event-banner.png</code></sub>
    </td>
    <td align="center" width="50%">
      <img src="./venue.png" alt="College Event Venue" width="100%" />
      <br />
      <sub><strong>Event Venue</strong> · <code>venue.png</code></sub>
    </td>
  </tr>
</table>

---

## Tech Stack

| Layer | Technology | Implementation Details |
| :--- | :--- | :--- |
| **Markup** | HTML5 (`index.html`) | Semantic sections, accessible form controls, native validation |
| **Styling** | CSS3 (`style.css`) | External stylesheet, Flexbox/Grid, Box Model, `:hover` states, `@media` queries |
| **Logic** | JavaScript ES6+ (`script.js`) | Modular arithmetic functions, conditionals, `addEventListener()`, DOM updates |
| **Hosting** | Git & GitHub Pages | Static production hosting served from the `main` branch |

---

## Project Structure

```text
Web-development-practical/
├── index.html          # Main HTML5 markup covering the practical implementations
├── style.css           # External CSS3 stylesheet & responsive breakpoints
├── script.js           # Client-side JavaScript interactivity & calculator logic
├── event-banner.png    # Hero banner image for the college event website
├── venue.png           # Venue visual asset for the college event website
├── LICENSE             # MIT License
└── README.md           # Project documentation
```

---

## Run Locally

1. **Clone the repository**
   ```bash
   git clone [https://github.com/adi-naryn/Web-development-practical.git](https://github.com/adi-naryn/Web-development-practical.git)
   cd Web-development-practical
   ```

2. **Open in your browser**
   - Double-click `index.html` to launch it directly, **or**
   - Serve it locally for live reloading:

<details>
<summary>Optional: Local Development Server Commands</summary>

- **VS Code:** Open the folder and click **Go Live** using the *Live Server* extension.
- **Python 3:**
  ```bash
  python3 -m http.server 8000
  ```
  Then visit `http://localhost:8000`.

</details>

---

## License

This project is open source and licensed under the **MIT License**. See [`LICENSE`](./LICENSE) for details.

---

<div align="center">
  <sub>Built by <a href="https://github.com/adi-naryn"><strong>Aditya Narayan Singh</strong></a> (<code>RU-26-00436</code>) · Rungta International Skills University, Bhilai</sub>
</div>
