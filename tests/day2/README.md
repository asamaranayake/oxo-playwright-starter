# Day 2 – parallelism cheat sheet (Block 15:20)

| Knob | Where | What it does |
|---|---|---|
| `fullyParallel: true` | playwright.config.ts | Tests inside one file run in parallel too |
| `workers` | config or `--workers=4` | Parallel processes on one machine |
| `--shard=1/2` | CLI / CI matrix | Split the suite across machines |
| `retries` | config (2 on CI) | Re-run failures; a pass on retry = **flaky**, fix it |
| `trace: 'on-first-retry'` | config | Trace only when something needed a retry |
| `test.describe.configure({ mode: 'serial' })` | in a file | Last resort for tests that truly depend on each other |

Try it: `npx playwright test --project=chromium --workers=1` vs `--workers=4` and compare the time.
