# ParaBank UI Automation Suite (Playwright + TypeScript)

This project is a UI automation test suite built for ParaBank’s demo banking application.  
The goal is to validate a set of key customer flows end-to-end:

- User authentication (login + logout)
- Bill payment
- Funds transfer
- Loan request flow
- Data generation for test input using Faker
- Reporting, linting, and workflow automation via GitHub Actions

The framework is structured so that every test remains independent, readable, and easily extendable.  
All dynamic data (user credentials, base URL, etc.) is externalized and kept out of version control.

---

## 1. Project Setup & Installation

### Prerequisites

Ensure the following are installed:

- Node.js (LTS recommended)
- npm (bundled with Node)
- Git
- VS Code or any editor of your choice

---

### Install Dependencies

```
npm install
```

### Install Playwright Browsers

```
npx playwright install
```

### Optional: Linux Dependencies

```
npx playwright install-deps
```

---

## 2. Environment Variables (.env Setup)

Create a `.env` file in the project root:

```
APP_BASE_URL=https://parabank.parasoft.com/parabank
USERNAME=adam123
PASSWORD=adam12345
```

⚠️ Notes:

- ParaBank demo users reset often — create a new one if login stops working.
- `.env` is always ignored by Git.

---

## 3. Available Commands

### Run all Playwright tests

```
npx playwright test
```

### Run a specific test file

```
npx playwright test src/ui/tests/auth.spec.ts
```

### Run headed mode

```
npx playwright test --headed
```

### Open HTML report

```
npx playwright show-report
```

### Lint the project

```
npm run lint
```

### Format using Prettier

```
npm run format
```

---

## 4. Project Structure

```
src/
 └─ ui/
     ├─ pages/
     ├─ tests/
     └─ utils/
.gitignore
.eslint.config.js
playwright.config.ts
```

### What each part does:

---

### `appPage.ts`

Base class that handles navigation and shared methods.

---

### `loginPage.ts`

Performs:

- Opening login page
- Typing credentials from `.env`
- Validating successful login via dashboard header

---

### `billPayPage.ts`

Handles:

- Navigating to the Bill Pay form
- Filling dynamic data using Faker
- Submitting a payment
- Validating success message

---

### `transferPage.ts`

Handles:

- Entering a transfer amount
- Performing the operation
- Validating confirmation text

---

### `loanPage.ts`

Handles:

- Filling loan amount + down payment
- Validating the outcome
- Ensures amounts stay between **1–5** because demo accounts typically hold small balances

**Why 1–5?**  
ParaBank demo accounts usually contain ~$85.  
Large loans frequently get denied, causing test instability.  
Keeping amounts tiny ensures stable, consistent approvals.

---

### `generate.ts`

Utility module responsible for:

- Fake payee names
- Address generation
- Phone numbers
- Account numbers
- Loan amounts (1–5)
- Down payments (1–5)

This keeps tests clean.

---

## 5. GitHub Workflows

Located in `.github/workflows/`.

### `lint.yml`

- Runs ESLint + Prettier checks on every push

### `playwright-tests.yml`

- Installs dependencies
- Installs browsers
- Executes Playwright tests
- Uploads test report

---

## 6. Linting & Formatting

### ESLint

```
npm run lint
```

Ensures code quality and prevents common mistakes.

### Prettier

```
npm run format
```

Ensures consistent formatting across the entire codebase.

---

## 7. Final Notes

- Always keep `.env` local.
- Create new demo users as older accounts sometimes get removed.
- Tests are written to run independently.
- Reports are automatically generated and stored under `playwright-report/`.

---

**Project is now fully ready for CI/CD and scalable UI testing.**
