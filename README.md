# Marc Rohann M. Ching — Personal Portfolio

<div align="center">

  [![GitHub Pages Deployment](https://img.shields.io/badge/Deploy-GitHub_Pages-22c55e?style=for-the-badge&logo=github)](https://rawrhann.github.io/portfolio/)
  [![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
  [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
  [![Cisco CCNA](https://img.shields.io/badge/Cisco_Certified-CCNA_ITN-1ba0d7?style=for-the-badge&logo=cisco)](https://www.netacad.com/)

  <p align="center">
    <strong>A modern, glassmorphic personal developer portfolio showcasing software engineering projects, industry internships, technical skills, and academic achievements.</strong>
  </p>

  <p align="center">
    <a href="https://rawrhann.github.io/portfolio/"><strong>Explore Live Demo »</strong></a>
    <br />
    <a href="#key-features">Features</a> •
    <a href="#project-structure">Structure</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#deployment">Deployment</a> •
    <a href="#contact">Contact</a>
  </p>
</div>

---

## 🌟 Overview

This repository contains the source code for the personal online portfolio of **Marc Rohann M. Ching**, a Computer Engineering student at the **Polytechnic University of the Philippines (PUP Manila)** specializing in full-stack software development and network infrastructure.

The portfolio is designed with modern glassmorphism, responsive typography, and lightweight vanilla technologies to deliver blazing fast load times and clean accessibility across mobile, tablet, and desktop devices.

---

## ✨ Key Features

- **🌓 Dynamic Dark / Light Mode:** Seamless theme switching with system preference detection and persistent state stored in `localStorage`.
- **💻 Hero Typing Animation:** Dynamic interactive role typing effect highlighting engineering specializations.
- **💼 Industry Experience Timeline:** Detailed breakdowns of real-world practicum experiences at **CliqueHa Information Services OPC** (Software Development) and **Goldilocks Bakeshop Inc.** (Cybersecurity & Networking).
- **📂 Interactive Project Showcase:** Project cards with category filters (*Full-Stack*, *Software & Apps*, *Algorithms & DSA*) and direct links to source code repositories.
- **📜 Certifications & Honors:** Highlights Cisco CCNA accreditation, PUP President's Lister honors, and technical speaking engagements.
- **📬 Functional Contact Hub:** Direct mailto form integration, interactive email clipboard copy with visual feedback, and social links.
- **⚡ Zero Build-Step Dependency:** High performance vanilla HTML5, CSS3, and JavaScript — no heavyweight bundlers required for quick deployment.
- **🚀 Automated GitHub Actions Deployment:** Pre-configured CI/CD workflow for automated deployment to GitHub Pages on every push to `main`.

---

## 📁 Project Structure

```text
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated GitHub Pages CI/CD workflow
├── assets/
│   ├── css/
│   │   └── style.css           # Glassmorphism, CSS variables, & responsive grid system
│   ├── js/
│   │   └── main.js             # Theme toggle, typewriter, filters, & interactions
│   ├── images/
│   │   └── profile.png         # Profile portrait image
│   └── resume.pdf              # Downloadable curriculum vitae / resume
├── .gitignore                  # Standard ignore rules
├── index.html                  # Semantic, accessible HTML5 single-page application
└── README.md                   # Repository documentation
```

---

## 🚀 Getting Started

### Prerequisites

All you need is a modern web browser (Google Chrome, Firefox, Microsoft Edge, Safari).

### Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Rawrhann/portfolio.git
   cd portfolio
   ```

2. **Open the project:**
   - Double-click `index.html` to open directly in your web browser.
   - Or use VS Code / Orca with **Live Server**:
     ```bash
     # Using Python built-in HTTP server:
     python -m http.server 8000
     ```
     Navigate to `http://localhost:8000`.

---

## 🌐 Deployment

### GitHub Pages (Recommended)

This repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`):

1. Go to your repository on GitHub: `https://github.com/Rawrhann/portfolio`.
2. Navigate to **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. Push any commit to the `main` branch:
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push origin main
   ```
5. Your site will automatically go live at:
   `https://rawrhann.github.io/portfolio/`

---

## 🛠️ Tech Stack

- **Markup:** HTML5 (Semantic & Accessible)
- **Styling:** Modern CSS3 (CSS Variables, Flexbox, CSS Grid, Glassmorphism, Keyframe Animations)
- **Scripting:** Vanilla JavaScript (ES6+)
- **Typography:** [Inter](https://fonts.google.com/specimen/Inter) & [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- **Icons:** [Font Awesome 6](https://fontawesome.com/)
- **Hosting:** GitHub Pages & GitHub Actions

---

## 👤 Author

**Marc Rohann M. Ching**
- 🎓 Computer Engineering Student, Polytechnic University of the Philippines
- 💼 Software Development Intern (Laravel 12, Docker, Playwright)
- 🔒 Cybersecurity & Networking Intern (Aruba Central, AWS Security Hub, Qualys)
- 🌐 GitHub: [@Rawrhann](https://github.com/Rawrhann)
- 🔗 LinkedIn: [marc-rohann-ching](https://www.linkedin.com/in/marc-rohann-ching-962973167/)
- ✉️ Email: [rohannching19@gmail.com](mailto:rohannching19@gmail.com)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
