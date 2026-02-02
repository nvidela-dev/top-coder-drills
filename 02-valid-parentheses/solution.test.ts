import { describe, it, expect } from 'vitest';
import { isValid } from './solution';

describe('02 - Valid Parentheses', () => {
  describe('Valid strings', () => {
    it('should return true for simple pair "()"', () => {
      expect(isValid('()')).toBe(true);
    });

    it('should return true for multiple pairs "()[]{}"', () => {
      expect(isValid('()[]{}')).toBe(true);
    });

    it('should return true for nested brackets "{[]}"', () => {
      expect(isValid('{[]}')).toBe(true);
    });

    it('should return true for deeply nested "([{}])"', () => {
      expect(isValid('([{}])')).toBe(true);
    });

    it('should return true for complex valid string "{[()()]}"', () => {
      expect(isValid('{[()()]}')).toBe(true);
    });

    it('should return true for alternating types "(){}[]"', () => {
      expect(isValid('(){}[]')).toBe(true);
    });
  });

  describe('Invalid strings', () => {
    it('should return false for mismatched types "(]"', () => {
      expect(isValid('(]')).toBe(false);
    });

    it('should return false for wrong nesting order "([)]"', () => {
      expect(isValid('([)]')).toBe(false);
    });

    it('should return false for unclosed bracket "("', () => {
      expect(isValid('(')).toBe(false);
    });

    it('should return false for extra closing bracket "())"', () => {
      expect(isValid('())')).toBe(false);
    });

    it('should return false for only closing bracket "}"', () => {
      expect(isValid('}')).toBe(false);
    });

    it('should return false for reversed pair ")("', () => {
      expect(isValid(')(')).toBe(false);
    });

    it('should return false for partial match "({)}"', () => {
      expect(isValid('({)}')).toBe(false);
    });
  });

  describe('Edge cases', () => {
    it('should return true for empty string', () => {
      expect(isValid('')).toBe(true);
    });

    it('should handle long valid string', () => {
      expect(isValid('(((())))[[[[]]]]{{{{}}}}()')).toBe(true);
    });

    it('should handle long invalid string', () => {
      expect(isValid('(((())))[[[[]]]]{{{{}}}}(]')).toBe(false);
    });

    it('should return false for single open bracket "["', () => {
      expect(isValid('[')).toBe(false);
    });

    it('should return false for single close bracket "]"', () => {
      expect(isValid(']')).toBe(false);
    });
  });

  describe('Complex patterns', () => {
    it('should validate "{{}[][[[]]]]}"', () => {
      expect(isValid('{{}[][[[]]]]}')).toBe(false);
    });

    it('should validate "((()))"', () => {
      expect(isValid('((()))')).toBe(true);
    });

    it('should validate interleaved valid "([]){}([])"', () => {
      expect(isValid('([]){}([])')).toBe(true);
    });

    it('should reject at first mismatch "][" ', () => {
      expect(isValid('][')).toBe(false);
    });
  });
});
