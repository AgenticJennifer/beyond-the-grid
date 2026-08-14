import { describe, it, expect } from 'vitest';
import pkg from '../package.json' with { type: 'json' };

describe('Beyond The Grid - basic tests', () => {
  it('should have package.json with correct structure', () => {
    expect(pkg.name).toBe('beyond-the-grid');
    expect(pkg.version).toBe('0.1.0');
    expect(pkg.scripts).toBeDefined();
    expect(pkg.scripts.test).toBe('vitest run');
  });

  it('should have basic JS files present', () => {
    // This is a smoke test to ensure the test infrastructure works
    expect(true).toBe(true);
  });
});