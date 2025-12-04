const tsParser = require("@typescript-eslint/parser");
const tsPlugin = require("@typescript-eslint/eslint-plugin");
const playwright = require("eslint-plugin-playwright");

// Load Playwright’s flat recommended config
const pwRecommended = playwright.configs["flat/recommended"];

module.exports = [
  // General TypeScript rules (non-test code)
  {
    files: ["**/*.ts"],
    ignores: ["src/ui/tests/**"],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: "latest",
      sourceType: "module",
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "off",
    },
  },

  // Playwright rules for test files ONLY
  {
    files: ["src/ui/tests/**/*.ts"],
    ...pwRecommended,
  },
];
