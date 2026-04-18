/** @type {import('jest').Config} */
module.exports = {
  rootDir: '../',
  displayName: 'unit',
  testEnvironment: 'jest-environment-jsdom',
  testMatch: [
    '<rootDir>/__tests__/unit/**/*.test.{js,jsx,ts,tsx}',
    '<rootDir>/__tests__/unit/**/*.spec.{js,jsx,ts,tsx}',
  ],
  // Use Next.js's built-in SWC transform directly, without the require-hook
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': ['@swc/jest', {
      jsc: {
        parser: {
          syntax: 'typescript',
          tsx: true,
          decorators: false,
        },
        transform: {
          react: {
            runtime: 'automatic',
          },
        },
      },
    }],
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(next|@next|@radix-ui|lucide-react|next-themes)/)',
  ],
  setupFiles: ['<rootDir>/testing/utils/jest-setup.js'],
  setupFilesAfterEnv: ['<rootDir>/testing/utils/setup-env.tsx'],
  moduleNameMapper: {
    // Handle CSS modules
    '^.+\\.module\\.(css|sass|scss)$': 'identity-obj-proxy',
    // Handle static assets
    '^.+\\.(png|jpg|jpeg|gif|webp|avif|ico|bmp|svg)$': '<rootDir>/testing/utils/file-mock.js',
    // Handle path aliases
    '^@/(.*)$': '<rootDir>/$1',
  },
  collectCoverageFrom: [
    'components/**/*.{ts,tsx}',
    'hooks/**/*.{ts,tsx}',
    'lib/**/*.{ts,tsx}',
    'app/api/**/*.{ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
    '!components/ui/**',
  ],
  coverageThreshold: {
    global: {
      branches: 60,
      functions: 60,
      lines: 70,
      statements: 70,
    },
  },
  coverageReporters: ['text', 'text-summary', 'lcov', 'json-summary'],
  maxWorkers: 2,
};
