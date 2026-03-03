# StudentProjectsHub

A ten-page web platform for university students, professors, and visitors to manage and explore academic projects. The site demonstrates semantic HTML5, responsive CSS3, and JavaScript-based form validation.

## Pages
- `index.html` &ndash; Home landing page
- `projects.html` &ndash; Table of submitted projects
- `accepted-topics.html` &ndash; Approved topic catalog
- `submit-project.html` &ndash; Project submission form with validation
- `resources.html` &ndash; Curated resource links
- `ask-question.html` &ndash; Question form for academic staff
- `about.html` &ndash; Platform story and team
- `contact.html` &ndash; Static contact information
- `gallery.html` &ndash; Media gallery with video and images
- `documentation.html` &ndash; Overview of documentation assets
- `dokumentacioni.html` &ndash; Detailed professor-mandated documentation

## Assets
- `assets/css/style.css` centralizes styling using CSS variables and responsive layouts.
- `assets/js/main.js` handles navigation highlights and validates form submissions.

Open any HTML file in a browser to explore the platform locally.

## Publishing to a New GitHub Repository
Follow these steps to publish the project to a fresh GitHub repository:

1. [Create a new repository on GitHub](https://github.com/new) without initializing it with a README or license.
2. In this project folder, run `git remote remove origin` if an origin already exists.
3. Add the GitHub repository as the new origin:
   ```bash
   git remote add origin https://github.com/<your-username>/<new-repo>.git
   ```
4. Push the current branch and set it as the upstream:
   ```bash
   git push -u origin $(git branch --show-current)
   ```

These commands upload the existing commit history and files so the project is available from your GitHub account.

## Mobile App Architecture (Mburoja)
- See `docs/mburoja-mobile-architecture.md` for the architecture-first React + Capacitor + Firebase blueprint, navigation tree, Firebase schema, Figma-first requirements, and execution order.


## Mburoja React Mobile Prototype
A working React + TypeScript + Vite prototype is available in `mburoja-app/` with:
- React Router tab navigation (`Home`, `Categories`, `Favorites`, `Settings`)
- Category → Dua List → Dua Detail flow
- Zustand favorites/settings state
- Firebase configuration scaffold and offline cache helper
- Tailwind-based mobile-first UI (390px layout)

Run locally:
```bash
cd mburoja-app
npm install
npm run dev
```
