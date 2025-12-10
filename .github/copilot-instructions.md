# Playwright Project Instructions

This is a Playwright automation testing project.

## Project Setup

- [x] Scaffold the Project - Playwright project structure created with tests directory, configuration files, and example tests
- [x] Install Dependencies - Run `npm install` to install Playwright and dependencies
- [x] Install Browsers - Run `npx playwright install` to install browser binaries

## Running Tests

- Test scripts are configured in package.json
- Use `npm test` to run tests in headless mode
- Use `npm run test:ui` for interactive UI mode
- Use `npm run test:headed` to see browsers
- Use `npm run test:debug` for debugging

## Configuration Files

- **playwright.config.ts** - Main configuration with multi-browser setup
- **package.json** - Project dependencies and test scripts
- **tsconfig.json** - TypeScript configuration
- **.gitignore** - Git ignore rules for build artifacts and dependencies

## Directory Structure

- **tests/e2e/** - E2E test files (TypeScript)
- **playwright-report/** - Generated test reports
- **test-results/** - Test results and traces
