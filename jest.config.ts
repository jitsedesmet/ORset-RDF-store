import type { Config } from 'jest';

const config: Config = {
  collectCoverage: true,
  coveragePathIgnorePatterns: [
    '/test/',
    '/node_modules/',
  ],
  moduleFileExtensions: [
    'ts',
    'js',
  ],
  testMatch: [
    '<rootDir>/test/**/*-test.ts',
  ],
  transform: {
    '\\.ts$': 'ts-jest',
  },
  // The default test timeout is not enough for engine tests, but is enough for packages
  testTimeout: 20_000,
  // Run all test suites serially so the two web-server suites never run in parallel.
  maxWorkers: 1,
};

export default config;
