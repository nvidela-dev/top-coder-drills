import { describe, it, expect } from 'vitest';
import { minWindow } from './solution';

describe('12 - Minimum Window Substring', () => {
  describe('Basic cases', () => {
    it('should return "BANC" for s="ADOBECODEBANC", t="ABC"', () => {
      expect(minWindow('ADOBECODEBANC', 'ABC')).toBe('BANC');
    });

    it('should return "a" for s="a", t="a"', () => {
      expect(minWindow('a', 'a')).toBe('a');
    });

    it('should return "" for s="a", t="aa"', () => {
      expect(minWindow('a', 'aa')).toBe('');
    });
  });

  describe('No valid window', () => {
    it('should return "" when t has char not in s', () => {
      expect(minWindow('abc', 'z')).toBe('');
    });

    it('should return "" when s is shorter than t', () => {
      expect(minWindow('ab', 'abc')).toBe('');
    });

    it('should return "" when t needs more of a char', () => {
      expect(minWindow('abc', 'aaa')).toBe('');
    });
  });

  describe('Exact match', () => {
    it('should return entire string when exact match', () => {
      expect(minWindow('abc', 'abc')).toBe('abc');
    });

    it('should return entire string when chars scrambled', () => {
      expect(minWindow('bac', 'abc')).toBe('bac');
    });
  });

  describe('Duplicate characters', () => {
    it('should handle duplicates in t', () => {
      expect(minWindow('aa', 'aa')).toBe('aa');
    });

    it('should find window with duplicates', () => {
      expect(minWindow('aab', 'aab')).toBe('aab');
    });

    it('should handle t="aa" in longer string', () => {
      expect(minWindow('baa', 'aa')).toBe('aa');
    });
  });

  describe('Multiple valid windows', () => {
    it('should return minimum window', () => {
      expect(minWindow('ADOBECODEBANC', 'ABC')).toBe('BANC');
    });

    it('should handle multiple options "cabwefgewcwaefgcf" t="cae"', () => {
      const result = minWindow('cabwefgewcwaefgcf', 'cae');
      expect(result.length).toBe(4); // "cwae" or "aefg" variants
    });
  });

  describe('Case sensitivity', () => {
    it('should be case sensitive - different cases', () => {
      expect(minWindow('Aa', 'a')).toBe('a');
    });

    it('should be case sensitive - no match', () => {
      expect(minWindow('A', 'a')).toBe('');
    });

    it('should handle mixed case in both strings', () => {
      expect(minWindow('aAbBcC', 'ABC')).toBe('AbBcC');
    });
  });

  describe('Single character t', () => {
    it('should find single char at start', () => {
      expect(minWindow('abc', 'a')).toBe('a');
    });

    it('should find single char at end', () => {
      expect(minWindow('abc', 'c')).toBe('c');
    });

    it('should find single char in middle', () => {
      expect(minWindow('abc', 'b')).toBe('b');
    });
  });

  describe('Edge cases', () => {
    it('should handle s equals t', () => {
      expect(minWindow('xyz', 'xyz')).toBe('xyz');
    });

    it('should handle window at very end', () => {
      expect(minWindow('xyzabc', 'abc')).toBe('abc');
    });

    it('should handle window at very start', () => {
      expect(minWindow('abcxyz', 'abc')).toBe('abc');
    });
  });

  describe('Complex patterns', () => {
    it('should find optimal in "abaacbab" t="abc"', () => {
      const result = minWindow('abaacbab', 'abc');
      expect(result.length).toBe(3);
      // Valid windows: "acb" (length 3)
    });

    it('should handle repeating pattern', () => {
      const result = minWindow('abcabcabc', 'abc');
      expect(result).toBe('abc');
    });
  });
});
