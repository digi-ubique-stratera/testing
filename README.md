# Testing Framework

A **repo-agnostic, 4-layer automated testing framework** for all projects.

## Architecture

```
testing/
├── configs/                  # Reusable Jest & Playwright configs
│   ├── jest.config.js         # Unit tests (SWC transform, jsdom)
│   ├── jest.integration.config.js  # Integration tests (node env)
│   └── playwright.config.ts  # Multi-browser E2E matrix
├── utils/                    # Shared test utilities
│   ├── jest-setup.js          # Global polyfills (runs before all tests)
│   ├── setup-env.tsx          # Next.js mocks (router, image, themes)
│   ├── test-helpers.tsx       # Custom render wrappers + helpers
│   └── file-mock.js           # Static asset mock for Jest
├── k6/
│   └── tests/
│       └── ci-smoke.js        # 30-second CI smoke gate
├── e2e/
│   ├── pages/                 # Page Object Models
│   │   ├── BasePage.ts
│   │   └── DashboardPage.ts
│   └── flows/                 # Test specifications
│       └── dashboard.spec.ts
├── .github/workflows/
│   ├── ci-test.yml            # 4-gate CI pipeline (triggers on PR)
│   └── nightly-performance.yml # Full k6 suite (runs nightly)
└── manifest.yaml              # Per-repo configuration
```

## Testing Pyramid

| Layer | Tool | Scope | When |
|---|---|---|---|
| **Unit** | Jest + React Testing Library | Components, hooks, utils | Every commit |
| **Integration** | Jest + Supertest | API route handlers | Every commit |
| **E2E** | Playwright | Critical user journeys | Every PR |
| **Performance** | k6 | Response times, error rates | Every PR (smoke) + Nightly (full) |

## Using This in a New Repo

### 1. Copy the configs

```bash
# From this repo, copy configs/ and utils/ into your app
cp -r configs/ your-app/testing/
cp -r utils/   your-app/testing/utils/
```

### 2. Add a manifest

Copy `manifest.yaml` and update it with your repo-specific settings.

### 3. Add test scripts to `package.json`

```json
{
  "scripts": {
    "test":             "jest --config testing/jest.config.js",
    "test:unit":        "jest --config testing/jest.config.js --testPathPattern=unit",
    "test:integration": "jest --config testing/jest.integration.config.js",
    "test:coverage":    "jest --config testing/jest.config.js --coverage",
    "test:e2e":         "playwright test --config testing/playwright.config.ts",
    "test:perf:smoke":  "k6 run testing/k6/tests/ci-smoke.js",
    "test:all":         "npm run test && npm run test:integration && npm run test:e2e"
  }
}
```

### 4. Install dependencies

```bash
npm install --save-dev jest jest-environment-jsdom @swc/jest @swc/core \
  @testing-library/react @testing-library/jest-dom @testing-library/user-event \
  @playwright/test identity-obj-proxy wait-on
```

### 5. Copy the GitHub Actions workflows

```bash
cp .github/workflows/ci-test.yml your-app/.github/workflows/
cp .github/workflows/nightly-performance.yml your-app/.github/workflows/
```

## Running Tests

```bash
# Unit tests only
npm run test

# Integration tests
npm run test:integration

# E2E (requires running dev server)
npm run test:e2e

# Open Playwright interactive UI
npm run test:e2e:ui

# k6 smoke gate
npm run test:perf:smoke

# Everything
npm run test:all
```

## Adding Tests to Your App

- **Unit tests** → `__tests__/unit/components/`, `__tests__/unit/lib/`
- **Integration tests** → `__tests__/integration/api/`
- **E2E tests** → `e2e/flows/` (add new spec files)
- **k6 scenarios** → `testing/k6/tests/` (add new `.js` files; nightly CI picks them up automatically)
