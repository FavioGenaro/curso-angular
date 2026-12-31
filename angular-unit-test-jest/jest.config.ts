// Esta es una configuración base CommonJS basada en el preset oficial del proyecto.
import type { Config } from 'jest';
import { createEsmPreset } from 'jest-preset-angular/presets/index.js';

export default {
  ...createEsmPreset(),
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  testMatch: ['<rootDir>/src/**/*.spec.ts'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  collectCoverage: true,
  coverageReporters: ['html', 'text-summary'],
  coverageDirectory: 'coverage',
} satisfies Config;
