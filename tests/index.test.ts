import { sowpodsSix } from 'sowpods-six';
import { describe, expect, it } from 'vitest';

describe('sowpodsSix', () => {
  it('should be an array', () => {
    expect(Array.isArray(sowpodsSix)).toBe(true);
  });
});
