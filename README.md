# Linting & Formatting Setup

A minimal JavaScript project setup with modern code quality tools — ESLint, Prettier, Husky, and Vitest.

---

## Option 1 — Clone this repository

If you want to use this project as a starter template:

### 1. Clone and install

```bash
git clone https://github.com/your-username/linting-formatting-demo.git
cd linting-formatting-demo
npm install
```

### 2. Run tests

```bash
npm run test:run
```

That's it — ESLint, Prettier and Husky are already configured. ✅

---

## Option 2 — Set up from scratch in your own project

Follow these steps to add the same setup to any JavaScript project.

### Step 1. Create a project

```bash
mkdir my-project
cd my-project
npm init -y
```

### Step 2. Install all tools

```bash
npm install -D vitest eslint @eslint/js prettier eslint-config-prettier husky lint-staged
```

### Step 3. Update `package.json`

```json
{
  "name": "my-project",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "test": "vitest",
    "test:run": "vitest run",
    "lint": "eslint .",
    "format": "prettier --write .",
    "prepare": "husky"
  },
  "devDependencies": {
    "@eslint/js": "^9.0.0",
    "eslint": "^9.0.0",
    "eslint-config-prettier": "^9.0.0",
    "husky": "^9.0.0",
    "lint-staged": "^15.0.0",
    "prettier": "^3.0.0",
    "vitest": "^4.0.0"
  },
  "lint-staged": {
    "*.{js,ts}": [
      "eslint --max-warnings 0",
      "prettier --write"
    ]
  }
}
```

### Step 4. Create `eslint.config.js`

```js
import js from '@eslint/js'

export default [
  js.configs.recommended,
  {
    rules: {
      'no-unused-vars': 'error',
      'no-console': 'warn'
    }
  }
]
```

### Step 5. Create `.prettierrc`

```json
{
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2
}
```

### Step 6. Create `.gitignore`

```
node_modules
dist
.env
```

### Step 7. Set up Git and Husky

```bash
git init
npx husky init
echo "npx lint-staged" > .husky/pre-commit
```

### Step 8. Create `index.js`

```js
export function add(a, b) {
  return a + b
}

export function isEven(n) {
  return n % 2 === 0
}

export function capitalize(str) {
  return str[0].toUpperCase() + str.slice(1)
}
```

### Step 9. Create `index.test.js`

```js
import { describe, it, expect } from 'vitest'
import { add, isEven, capitalize } from './index.js'

describe('add', () => {
  it('adds two numbers', () => {
    expect(add(2, 3)).toBe(5)
  })
  it('works with negative numbers', () => {
    expect(add(-1, 1)).toBe(0)
  })
})

describe('isEven', () => {
  it('returns true for even number', () => {
    expect(isEven(4)).toBe(true)
  })
  it('returns false for odd number', () => {
    expect(isEven(3)).toBe(false)
  })
})

describe('capitalize', () => {
  it('capitalizes first letter', () => {
    expect(capitalize('hello')).toBe('Hello')
  })
})
```

### Step 10. Run tests

```bash
npm run test:run
```

---

## How Pre-commit Hook Works

Every time you run `git commit`, Husky automatically:

1. Runs **ESLint** — if any errors found, commit is blocked ❌
2. Runs **Prettier** — formats your code automatically ✅

```bash
git add index.js
git commit -m "your message"
# ESLint and Prettier run automatically
```

---

## Tools

| Tool | Purpose |
|------|---------|
| **Vitest** | Unit testing |
| **ESLint** | Finds code errors and bad practices |
| **Prettier** | Formats code automatically |
| **Husky** | Runs checks before every git commit |
| **lint-staged** | Runs ESLint and Prettier only on changed files |

---

## Project Structure

```
demo-tool/
├── .husky/
│   └── pre-commit
├── index.js
├── index.test.js
├── eslint.config.js
├── .prettierrc
├── .gitignore
└── package.json
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/demo-tool.git
cd demo-tool
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run tests

```bash
npm run test:run
```

### 4. Run ESLint

```bash
npm run lint
```

### 5. Run Prettier

```bash
npm run format
```

---

## How Pre-commit Hook Works

Every time you run `git commit`, Husky automatically:

1. Runs **ESLint** on staged `.js` files — if any errors found, commit is blocked
2. Runs **Prettier** on staged `.js` files — formats code automatically

This ensures no broken or poorly formatted code gets committed.

```bash
git add index.js
git commit -m "your message"
# ESLint and Prettier run automatically here
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |
| `npm run lint` | Check for ESLint errors |
| `npm run format` | Format all files with Prettier |

---

## Requirements

- Node.js v18+
- npm v8+
- Git
