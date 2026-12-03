# Playwright Class

Playwright, Cucumber, and Mocha examples using page objects and data-driven tests.

## Setup

```powershell
npm ci
```

Set credentials in your shell before running login tests. Do not commit credentials:

```powershell
$env:NAUKRI_USERNAME = "your-username"
$env:NAUKRI_PASSWORD = "your-password"
$env:ORANGEHRM_USERNAME = "your-username"
$env:ORANGEHRM_PASSWORD = "your-password"
```

Run the Playwright or Cucumber tests with:

```powershell
npx playwright test
npm run test:cucumber
```

Generated reports and the local `TestData` directory are excluded from this repository.
