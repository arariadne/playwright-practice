# Playwright practice project

A small sign-in and task app with 8 Playwright tests that run in GitHub Actions.
Practice project with demo data only. Demo login: qa@example.com / Passw0rd!

## What is tested
- Sign-in: valid, wrong password, empty fields, server error (mocked), sign-out
- Tasks: still saved after reload, blank input rejected, double click adds once

## Run it (PowerShell)
Needs Node.js. In this folder:

    npm install
    npx playwright install chromium
    npm test
    npm run report

`npm start` opens the app at http://localhost:3000 so you can try it by hand.
`npx playwright test --ui` lets you watch each step.

## Put it on GitHub and run CI
1. On github.com create a repo named `playwright-practice` and tick "Add a README".
2. Clone it, then make a branch:

       git clone https://github.com/arariadne/playwright-practice.git
       cd playwright-practice
       git switch -c add-tests

3. Copy everything from the unzipped folder into it, including `.github` and `.gitignore`.
   Do not copy `node_modules`.
4. Install (this creates `package-lock.json`, which CI needs), commit and push:

       npm install
       git add .
       git commit -m "Add Playwright tests and CI workflow"
       git push -u origin add-tests

5. Open a pull request. The tests run on the PR. Merge when the check is green.

## Show CI catching a bug
1. Update main and make a new branch:

       git switch main
       git pull
       git switch -c break-save

2. In `public/app.js`, inside the add-task code, change `saveTasks(tasks);` to `// saveTasks(tasks);`
3. Commit, push and open a pull request. The check turns red: the task disappears after reload.
4. Open the failed run, download `playwright-report`, unzip it and run
   `npx playwright show-report <unzipped-folder>` to see the trace.
5. Restore the line, commit and push. The check turns green.

Optional: add a branch protection rule on `main` that requires the `test` check,
so a red PR cannot be merged.
