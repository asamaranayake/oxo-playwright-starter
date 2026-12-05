# OXO Tech · Playwright Starter (Toolshop)

TalentFirst Academy · *Practical. Mentor-Led. Real Confidence.*

`main` holds **only the setup and one smoke test**. All workshop code lives on the
day branches below, so you only see each exercise when we reach it.

Every exercise runs against [Practice Software Testing – Toolshop](https://practicesoftwaretesting.com)
(UI + API), with [The Internet](https://the-internet.herokuapp.com) as the Day 1 playground.

## Setup check (do this before Day 1)

```bash
git clone https://github.com/asamaranayake/oxo-playwright-starter.git
cd oxo-playwright-starter
npm ci
npx playwright install chromium
npx playwright test tests/00-smoke.spec.ts     # must be green
```

Optional: `cp .env.example .env` to change URLs or accounts. If venue internet fails,
point `BASE_URL` / `API_URL` at a local Docker copy of Toolshop.

## Which branch do I use?

| Day | Start the day on | Then |
|---|---|---|
| Day 1 | `git checkout day1-start` | Write the exercises yourself; checkpoints are catch-up points |
| Day 2 | `git checkout day2-start` | Same idea, `day2-checkpoint-1` … `-7` |
| Day 3 | `git checkout day3-start` | `day3-review` for the Healer review exercise |

### What is a checkpoint?

You write the code yourself from the scenario the trainer gives. A checkpoint is the
**trainer's finished version at the end of a block**. Use it only to compare with your
answer, or to catch up if you fell behind, so everyone starts the next block from the same code.

```bash
git stash                       # or: git commit -am "my work"
git checkout day1-checkpoint-2
```

| Branch | Block | Contains the solution for |
|---|---|---|
| `day1-start` | Day 1 09:20 | Config, smoke test, exercise stubs (`test.fixme`) |
| `day1-checkpoint-1` | 09:40 Locator strategy | Locator Golf |
| `day1-checkpoint-2` | 10:45 Waits & assertions | Web-first assertions, search/filter/sort, soft assertions |
| `day1-checkpoint-3` | 13:00 Complex UI & debugging | iframes, dialogs, popups, upload/download, hover, keys |
| `day1-checkpoint-4` | 14:45 Mini-project | Full E2E: login, 2 items, cart total, payment step |
| `day2-start` | Day 2 09:00 | Same as `day1-checkpoint-4` |
| `day2-checkpoint-1` | 09:15 Page Object Model | Page objects + `HeaderComponent` |
| `day2-checkpoint-2` | 10:45 Fixtures & config | `test.extend` fixtures, Firefox + mobile projects |
| `day2-checkpoint-3` | 11:30 Auth & storage state | Setup project, API login, customer/admin roles |
| `day2-checkpoint-4` | 13:00 API testing | `request` tests against the Toolshop API |
| `day2-checkpoint-5` | 13:50 UI + API integration | Create cart via API, verify in UI |
| `day2-checkpoint-6` | 14:45 Network mocking | `page.route`: empty state, 500 error, slow network |
| `day2-checkpoint-7` | 15:20 Parallelism & CI | GitHub Actions, sharding, reporting (final Day 2 code) |
| `day3-start` | Day 3 | Playwright MCP config, agents seed test |
| `day3-review` | Day 3 | Three Healer diffs to review |

## Useful commands

```bash
npm test                 # all tests
npm run test:smoke       # only the smoke test
npm run test:ui          # UI Mode
npm run test:headed      # watch the browser
npm run codegen          # record + pick locators on Toolshop
npm run report           # open the last HTML report
```

## Rules of the room

- `waitForTimeout` is banned. Use web-first assertions (`expect(locator)…`).
- Toolshop is a **shared public demo**: don't assert on data you didn't create, and never place real orders.
- Demo accounts (published by Toolshop): `customer@`, `customer2@`, `admin@practicesoftwaretesting.com`, password `welcome01`.

---
© 2026 TalentFirst Academy · Dhanushka Akila Samaranayake
