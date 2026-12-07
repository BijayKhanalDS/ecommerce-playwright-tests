# Test plan: demo web shop and booking API

## Scope

**In scope**

- Web shop (saucedemo.com): login, product list and sorting, cart, checkout, order totals.
- Booking REST API (restful-booker): authentication, create, read, update, delete, search.

**Out of scope**

- Real payments (the shop has none), load testing, visual design review, accessibility audit (possible next step).

## Approach

| Level | What | Tool |
| --- | --- | --- |
| End-to-end UI | Customer journeys through the shop | Playwright (TypeScript), Page Object Model |
| API | Contract and behaviour of each endpoint, positive and negative | Playwright request client |
| Cross-browser | Every UI test in Chromium, Firefox and WebKit | Playwright projects |

## Suites

| Tag | Purpose | When it runs |
| --- | --- | --- |
| `@smoke` | A few critical paths: login, add to cart, full purchase, API create/read | Every push and before every release |
| `@regression` | All functional checks, including negative cases | Every push and nightly on weekdays |

## Entry and exit criteria

- **Entry:** the build is deployed and the health checks pass (`/ping` for the API, login page loads for the shop).
- **Exit:** all smoke tests pass; no open critical or high defects; known defects are tracked (see `bug-reports/`) and marked with `test.fail()` so they cannot hide new failures.

## Test data

- Shop: the practice accounts the shop publishes (`standard_user`, `locked_out_user`, `problem_user`).
- API: each test creates its own booking with a unique name, so tests do not depend on each other and can run in parallel.

## Risks

| Risk | Mitigation |
| --- | --- |
| Public practice sites can be slow or down | Retries in CI; health-check tests show quickly whether the target is up |
| Shared API data can change between runs | Each test creates the data it reads |
| Flaky timing in the UI | Playwright's auto-waiting and web-first assertions; no fixed sleeps |

## Reporting

- HTML report per run (traces, screenshots and video on failure).
- JUnit XML (`test-results/junit.xml`) for import into Jira X-Ray as a test execution.
