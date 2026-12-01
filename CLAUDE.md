# Rules for this repo

This is a static personal site (denniswhatever.com), published with GitHub Pages. It uses plain HTML, CSS and JavaScript. It has no build step. Read README.md and PLAN.md before you start.

## Git rules
- Never push to main. Always use a new branch and open a PR.
- Never merge a PR. The owner decides after review.
- One task for each branch. Name branches claude/<short-task-name>.
- Make small commits with clear messages.
- Do not change files in .github/workflows/ unless the brief says so.

## Notes in every PR
Use these headings: What changed, Why, Files changed, How I tested, Risks, How to undo.

## Scope
- Change only the files the brief names. If another file needs a change, do not change it. Write it in the PR notes.
- Do not change the design or layout unless the brief says so.
- Do not add dependencies to package.json. Do not add a build step.
- Do not load fonts, scripts or images from other sites.
- Never put secrets, tokens or keys in any file.

## Checks before you open the PR
- npm test must pass.
- Run npm start. Open every page you changed and click its links.
- Keep all links relative. The site must work at denniswhatever.com and at bracawzy.github.io/Claudetest.

## Site notes
- The header, nav and footer are repeated in every page. Change them in all pages together.
- The public contact address is hello@denniswhatever.com.
