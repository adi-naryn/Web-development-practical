# Web Development Laboratory — Set B (Units 1–5)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Ready-222222?style=flat-square&logo=github&logoColor=white)

All five unit-wise practical projects for **Web Development: HTML, CSS, and JavaScript** (`RU-100-01-00002-V2`), organized into self-contained folders ready to publish as **5 separate GitHub repositories**.

**Student:** Aditya Narayan Singh (`RU-26-01803`)  
**Institution:** School of Computer Science and Engineering, Rungta International Skills University, Bhilai

---

## Repository Index

| Practical | Unit | Folder / Suggested Repo Name | Tech Stack |
| :--- | :--- | :--- | :--- |
| **Practical 1** | Unit 1 — HTML Fundamentals | `Practical-1-Travel-Webpage` | HTML5 |
| **Practical 2** | Unit 2 — HTML5 Web Page Development | `Practical-2-Event-Registration` | HTML5, CSS3 |
| **Practical 3** | Unit 3 — CSS | `Practical-3-College-Courses` | HTML5, External CSS3 |
| **Practical 4** | Unit 4 — JavaScript Fundamentals | `Practical-4-Simple-Calculator` | HTML5, CSS3, Vanilla JS |
| **Practical 5** | Unit 5 — Web Hosting & Deployment | `Practical-5-College-Event-Website` | HTML5, CSS3, Images, GitHub Pages |

Each folder includes its own `index.html`, organized asset subfolders (`css/`, `js/`, `images/`), project-specific `README.md`, `LICENSE`, and `.gitignore`.

---

## Quick Push Script (Push All 5 Separate Repos)

After creating 5 empty public repositories on GitHub matching the folder names above, run this from inside `Web-Dev-Lab-Set-B/`:

```bash
for repo in Practical-1-Travel-Webpage Practical-2-Event-Registration Practical-3-College-Courses Practical-4-Simple-Calculator Practical-5-College-Event-Website; do
  (
    cd "$repo"
    git init
    git add .
    git commit -m "Initial commit: $repo"
    git branch -M main
    git remote add origin "https://github.com/adinarayan0706-stack/$repo.git"
    git push -u origin main
  )
done
```

Then enable **GitHub Pages** (`Settings → Pages → main / (root)`) on `Practical-5-College-Event-Website` (and any of the other repos if you want live previews for all 5).
