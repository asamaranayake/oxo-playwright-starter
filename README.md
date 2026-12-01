# OXO Tech · Playwright Starter (Toolshop)

TalentFirst Academy · *Practical. Mentor-Led. Real Confidence.*

Starter project for the OXO Tech Playwright workshop. Every exercise runs against
[Practice Software Testing – Toolshop](https://practicesoftwaretesting.com) (UI + API),
with [The Internet](https://the-internet.herokuapp.com) as the Day 1 playground for frames, dialogs and tabs.

## Setup (09:20 setup check)

```bash
git clone <repo-url> oxo-playwright-starter
cd oxo-playwright-starter
git checkout day1-start
npm ci
npx playwright install chromium
npx playwright test tests/00-smoke.spec.ts     # must be green before we move on
```

Optional: `cp .env.example .env` to change URLs or accounts. If venue internet fails,
point `BASE_URL` / `API_URL` at a local Docker copy of Toolshop.

## Fell behind? Jump to a checkpoint

Your work is safe – commit or stash it first, then check out the checkpoint:

```bash
git stash            # or: git commit -am "my work"
git checkout day1-checkpoint-2
```

| Branch | Block | What it adds |
|---|---|---|
| `day1-start` | 09:20 Setup check | Config, smoke test, exercise stubs (`test.fixme`) |
| `day1-checkpoint-1` | 09:40 Locator strategy | Locator Golf answers |
| `day1-checkpoint-2` | 10:45 Waits, assertions & dynamic content | Web-first assertions, search/filter/sort, soft assertions |
| `day1-checkpoint-3` | 13:00 Complex UI & debugging | iframes, dialogs, popups, upload/download, hover, keys |
| `day1-checkpoint-4` | 14:45 Mini-project | Full E2E: login → 2 items → cart total → payment step |
| `day2-start` | Day 2 09:00 | Same as `day1-checkpoint-4` – where Day 2 begins |
| `day2-checkpoint-1` | 09:15 Page Object Model | Page objects + `HeaderComponent`, Day 1 tests refactored |
| `day2-checkpoint-2` | 10:45 Fixtures & config | `test.extend` page fixtures, Firefox + mobile projects |
| `day2-checkpoint-3` | 11:30 Auth & storage state | Setup project, API login, customer/admin roles |
| `day2-checkpoint-4` | 13:00 API testing | `request` tests against the Toolshop API |
| `day2-checkpoint-5` | 13:50 UI + API integration | Create cart via API → verify in UI |
| `day2-checkpoint-6` | 14:45 Network mocking | `page.route`: empty state, 500 error, slow network |
| `day2-checkpoint-7` | 15:20 Parallelism & CI | GitHub Actions workflow, sharding, reporting |
| `main` | – | Final state of Day 2 |

## Useful commands

```bash
npm test                 # all tests, Chromium only
npm run test:all         # Chromium + Firefox + mobile (from day2-checkpoint-2)
npm run test:ui          # UI Mode (best for learning and debugging)
npm run test:headed      # watch the browser
npm run test:flaky       # Day 1 "Spot the flake" exercise
npm run codegen          # record + pick locators on Toolshop
npm run report           # open the last HTML report
npx playwright test --debug tests/day1/05-mini-project.spec.ts
npx playwright show-trace test-results/<folder>/trace.zip
```

## Rules of the room

- `waitForTimeout` is banned. Use web-first assertions (`expect(locator)…`).
- Toolshop is a **shared public demo**. Other people change its data while we test:
  don't assert on things you didn't create, and never place real orders.
- Demo accounts (published by Toolshop): `customer@`, `customer2@`, `admin@practicesoftwaretesting.com`, password `welcome01`.

---
© 2026 TalentFirst Academy · Dhanushka Akila Samaranayake
