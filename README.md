> 🇷🇴 Versiunea în română: https://github.com/gdatcu/qualiadept-s11-locatori

# QualiAdept QA Automation Bootcamp – Session 11: Locator Philosophy (English edition)

The Session 11 repository (Module 5 – Locator Strategies and Assertions): user-facing
locators (`getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, `getByTestId`), strict mode,
chaining and `filter()`, refactoring the S10 suite and the **Zero Fragile Selectors & Clean Code Policy**.

The application under test: **Task Tracker v1.1**, published at <https://tasktracker.qualiadept.eu>.
The identical local copy is in `task-tracker/` (`BASE_URL=http://localhost:3000`).

## Quick start

```bash
git clone https://github.com/gdatcu/qualiadept-s11-locatori-en.git
cd qualiadept-s11-locatori-en
npm install
npx playwright install
npm test
```

Requirements: Node.js 22, 24 or 26 and `@playwright/test` 1.65 (from `package.json`).

## Contents

| Folder / file | Contents |
|---|---|
| `tests/s11/` | The examples and solutions from chapters 1–7 of the course material |
| `tests/task-tracker/` | Suite A – Task Tracker v1.1, on Chromium, Firefox and WebKit |
| `tests/todomvc/` | Suite B – TodoMVC (public training application) |
| `tests/saucedemo/` | Suite C – SauceDemo (public training application) |
| `tests/locator-lab/` | Forbidden patterns and a deliberately failing test (runs only on demand) |
| `tests/tema/` | The homework starter (Module 11 on certify.qualiadept.eu) – **no solution** |
| `scripts/check-hygiene.mjs` | Zero Fragile Selectors & Clean Code Policy |
| `task-tracker/` | The local copy of the v1.1 application |

> The homework starter in `tests/tema/` is identical to the one on certify.qualiadept.eu (its comments are in Romanian).

## Scripts

| Command | What it does |
|---|---|
| `npm test` | The default projects (Suite A × 3 browsers, the examples, TodoMVC, SauceDemo) |
| `npm run test:tracker` | Suite A only |
| `npm run test:exemple` | The examples from the course material |
| `npm run test:lab` | `locator-lab` (fails on purpose) |
| `npm run test:tema` | The homework starter |
| `npm run check:hygiene` | Policy check on `tests/` (excluding `locator-lab` and `tema`) |
| `npm run report` | The HTML report |

## M11 Homework

The starter is in `tests/tema/task-tracker-locators.spec.ts`. The platform evaluates the homework in two stages:
Stage 1 (static rules, including on comments) and Stage 2 (real execution in Chromium, with Playwright 1.52,
no retries). Do not use `locator.visible()`, `locator.within()` or the `description` option in the homework.

The public sites (TodoMVC, SauceDemo) may change without notice; the tests against them are not part of the team's CI.
