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

## Jenkins Allure report

The Playwright configuration writes Allure results to `allure-results` and an HTML report to `playwright-report`. In a Windows Jenkins batch build step, run:

```bat
call npm ci
if errorlevel 1 exit /b 1
call npx playwright install chromium
if errorlevel 1 exit /b 1
if exist allure-results rmdir /s /q allure-results
call npx playwright test
if errorlevel 1 exit /b 1
```

Add Jenkins' **Allure Report** post-build action and set its results path to `allure-results`; Jenkins generates and publishes the Allure report. Configure login credentials in Jenkins as environment variables. Without `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD`, the OrangeHRM Playwright test is skipped.

Generated reports and the local `TestData` directory are excluded from this repository.
