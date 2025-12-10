# AIAgentMCP Playwright Project

A Playwright testing project for end-to-end and browser automation testing.

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in UI mode
```bash
npm run test:ui
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Debug tests
```bash
npm run test:debug
```

### Generate test code
```bash
npm run codegen
```

## Project Structure

```
AIAgentMCP/
├── tests/
│   └── e2e/
│       └── (test files here)
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Configuration

- **playwright.config.ts** - Main Playwright configuration file
- **Tests** run in parallel by default
- **Reports** are generated in HTML format in the `playwright-report` directory

## CI/CD Integration

The project is configured to work with CI/CD pipelines. Set the `CI` environment variable to enable:
- Retry logic (2 retries)
- Single worker mode
- Only on CI

## Browser Support

Tests run against:
- Chromium
- Firefox
- WebKit
- Mobile Chrome
- Mobile Safari

## Learn More

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
