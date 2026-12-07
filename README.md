# E-commerce test automation with Playwright and TypeScript

End-to-end UI tests for a demo web shop and API tests for a booking REST API, written in Playwright and TypeScript. The suite runs across three browsers in GitHub Actions and in Docker, can run as a Kubernetes Job, and produces JUnit results for Jira X-Ray.

The targets are public practice sites built for test automation: [Sauce Demo](https://www.saucedemo.com) (web shop) and [Restful Booker](https://restful-booker.herokuapp.com) (REST API).

## What is covered

| Area | Tests |
| --- | --- |
| Login | Successful login; four rejected logins (data-driven); protected page redirect |
| Product list | Sorting by price and name; cart badge updates; product data present |
| Checkout | Full purchase end to end; order totals add up; three required-field checks (data-driven) |
| Known defects | A real defect found in the shop, documented in `docs/bug-reports/` and marked with `test.fail()` |
| Booking API | Health check; create and read; update with and without a token; delete; search; bad credentials |

Each UI test runs in **Chromium, Firefox and WebKit**.

## Design

- **Page Object Model** (`pages/`): selectors and actions live in one class per page, so a UI change means one fix, not many.
- **Custom fixtures** (`fixtures/test-fixtures.ts`): tests ask for the page objects they need; `loggedIn` hides the login steps.
- **Data-driven tests** (`test-data/`): one test body, many cases.
- **Tags**: `@smoke` for the critical paths, `@regression` for everything.
- **Independent tests**: API tests create their own data with unique names, so they run in parallel without clashing.
- **No fixed waits**: Playwright's auto-waiting and web-first assertions only.

## Run it

Requires Node.js 20 or later.

```bash
npm ci
npx playwright install --with-deps
npm test                  # everything
npm run test:smoke        # critical paths only
npm run test:api          # API only
npm run test:headed       # watch the browser
npm run report            # open the last HTML report
```

### Docker

```bash
docker build -t ecommerce-tests .
docker run --rm ecommerce-tests                                  # all tests
docker run --rm ecommerce-tests --project=chromium --grep @smoke # a subset
```

### Kubernetes (local, with kind)

```bash
docker build -t ecommerce-tests:local .
kind create cluster --name qa
kind load docker-image ecommerce-tests:local --name qa
kubectl apply -f k8s/test-job.yaml
kubectl logs -f job/ecommerce-smoke-tests
```

## CI/CD

`.github/workflows/playwright.yml` type-checks the code, then runs each browser and the API suite as parallel jobs on every push, on pull requests and on weekday mornings. HTML reports and JUnit XML are kept as build artifacts.

## Reports and X-Ray

- HTML report with traces, screenshots and video for failed tests.
- JUnit XML in `test-results/junit.xml`; see `docs/xray-import.md` for importing it into Jira X-Ray.

## Documentation

- `docs/test-plan.md`: scope, approach, suites, entry and exit criteria, risks
- `docs/bug-reports/`: defects found while testing

## Project structure

```
pages/          Page objects
fixtures/       Custom Playwright fixtures
test-data/      Users, products, customer data, booking builder
tests/ui/       Browser tests
tests/api/      REST API tests
docs/           Test plan, bug reports, X-Ray guide
k8s/            Kubernetes Job
.github/        CI workflow
```
