# Rules for this repo

This is a static personal site (denniswhatever.com), published with GitHub Pages. It uses plain HTML, CSS and JavaScript. It has no build step. Read README.md and PLAN.md before you start.

## Git rules
- Never push to main. Always use a new branch and open a PR.
- Never merge a PR. The owner decides after review.
- One task for each branch. Name branches claude/<short-task-name>.
- Make small commits with clear messages.
- Do not change files in .github/workflows/ unless the brief says so.

## Notes in every PR
Use these headings: Task, What changed, Why, Files changed, How I tested, Risks, How to undo.
Under Task, copy the brief word for word. The reviewer compares the change with it.

## Automation on every PR
- The gate reads .github/automation.json from main. It labels the PR auto-merge-ok or needs-owner and explains why.
- The reviewer posts one comment with a pass or fail verdict and a list of claims only the owner can check.
- Protected files in .github/automation.json always wait for the owner. Do not change a protected file unless the brief names it.
- Do not try to get around the gate or the reviewer. If a rule blocks the task, stop and say so in the PR notes.
- Keep each PR small: one idea, 20 files at most.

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
