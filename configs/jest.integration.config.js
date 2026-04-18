// Polyfill standard Web APIs for older Node.js environments (Next.js 15+ needs this to parse next/jest)
if (typeof Request === 'undefined') {
  global.Request = class Request {};
  global.Response = class Response {};
  global.fetch = () => Promise.resolve();
  global.Headers = class Headers {};
}

const nextJest = require('next/jest.js');

const createJestConfig = nextJest({ dir: './' });

/** @type {import('jest').Config} */
const customConfig = {
  rootDir: '../',
  displayName: 'integration',
  testEnvironment: 'node',
  testMatch: [
    '<rootDir>/__tests__/integration/**/*.test.{js,jsx,ts,tsx}',
    '<rootDir>/__tests__/integration/**/*.spec.{js,jsx,ts,tsx}',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  testTimeout: 30000,
};

module.exports = createJestConfig(customConfig);
