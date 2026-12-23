import type { Config } from 'jest';

const config: Config = {
  collectCoverage: true,
  coveragePathIgnorePatterns: [
    '/test/',
    '/node_modules/',
  ],
  coverageProvider: 'babel',
  moduleFileExtensions: [
    'ts',
    'js',
  ],
  testEnvironment: 'node',
  testMatch: [
    '<rootDir>/test/**/*-test.ts',
  ],
  transform: {
    '\\.ts$': [ 'ts-jest', {
      // Silences the advice to use isolatedModules, since that disables type-checking of tests
      diagnostics: { ignoreCodes: [ 151002 ]},
    }],
  },
  // The default test timeout is not enough for engine tests, but is enough for packages
  testTimeout: 20_000,
  // Run all test suites serially so the two web-server suites never run in parallel.
  maxWorkers: 1,
};

export default config;
