# ProjectHub — the cumulative P-23 project

One repository for the whole semester. Every practical adds functionality to the
same application, and every `push` automatically runs all published tests.

Create your repository with **Use this template → Create a new repository**.
This is not a fork: you get a regular private repository with its own history.

## Requirements

- Node.js **22.13** or newer — check with `node --version`
- npm 10+ (included with Node.js)

## 1. Install dependencies

```bash
npm ci
```

`npm ci` installs the exact versions pinned in `package-lock.json`.

## 2. Develop

```bash
npm run dev      # local development server
npm run build    # type check and production build
npm run preview  # preview the built application
```

Work normally and commit as often as you like. Run `npm run build` before
committing: if it fails locally, it will fail in GitHub Actions too.

## 3. Commit

```bash
git add .
git commit -m "feat: implement ProjectHub routes"
```

## 4. Push

```bash
git push
```

The push starts **ProjectHub automatic tests**. There is nothing else to run.

## 5. Read the result in Actions

1. Open your repository on GitHub and select **Actions**.
2. Open the newest **ProjectHub automatic tests** run for your commit.
3. The run summary contains this table:

| Practical | Automatic tests | Status |
| --- | --- | --- |
| Practical 1 — React Router | 50/80 | PASS |

The same page shows the commit SHA and grader version. Automatic tests are scored
out of **80**. The Actions result is provisional until the instructor re-runs
the canonical grader locally on the exact same SHA.

## 6. Submit in Moodle

Submit exactly two items:

**An exact-commit permalink.** Get the SHA of your final commit:

```bash
git rev-parse HEAD
```

and use a link of the form
`https://github.com/everlabs-university/p23-projecthub-<your-login>/commit/<SHA>`.
A branch link such as `/tree/main` is not accepted because it changes.

**A screenshot of the Actions summary** for the same commit, showing the
practical, score, and status.

## Do not

- open a pull request;
- create tags or releases;
- look for a submit command: `npm run submit` and `npm run grade` do not exist;
- fork the template;
- add secrets: automatic grading does not need them.

Submission is always `commit` → `push` → permalink and screenshot in Moodle.

## Repository layout

```text
.github/workflows/grade.yml   calls the canonical grader; do not edit
index.html                    Vite entry point
src/main.tsx                  React application mount
src/App.tsx                   root component (default export)
src/styles.css                application styles
```

`.github/workflows/grade.yml` is compared byte for byte with the canonical file.
Any change, including formatting, invalidates the submission.

`vitest`, `jsdom`, and Testing Library are included only so the canonical tests
can run in the repository. You are not required to write your own tests.

## Assignments

Practical briefs, public contracts, and grading criteria are in
`p23-projecthub-course`.
