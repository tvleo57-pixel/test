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

### Optional automation script

If you prefer a single command, use `scripts/publish_to_github.sh` to create the repository through the GitHub API and push the current branch.

1. Install the prerequisites: `curl`, `jq`, and a Git client.
2. Create a [personal access token](https://github.com/settings/tokens) with **repo** scope and export it as `GITHUB_TOKEN`.
3. Run the script with your GitHub username, repository name, and optional branch (defaults to the current branch):

   ```bash
   export GITHUB_TOKEN=ghp_yourtokenhere
   scripts/publish_to_github.sh your-username studentprojectshub main
   ```

The script will provision the repository if needed, set it as the `origin` remote, and push the branch so the project is live on GitHub.
