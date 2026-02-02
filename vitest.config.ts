import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    include: ['**/solution.test.ts'],
    testTimeout: 5000,
  },
});
