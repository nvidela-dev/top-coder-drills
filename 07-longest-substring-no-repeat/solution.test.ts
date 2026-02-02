import { describe, it, expect } from 'vitest';
import { lengthOfLongestSubstring } from './solution';

describe('07 - Longest Substring Without Repeating Characters', () => {
  describe('Basic cases', () => {
    it('should return 3 for "abcabcbb"', () => {
      expect(lengthOfLongestSubstring('abcabcbb')).toBe(3);
    });

    it('should return 1 for "bbbbb"', () => {
      expect(lengthOfLongestSubstring('bbbbb')).toBe(1);
    });

    it('should return 3 for "pwwkew"', () => {
      expect(lengthOfLongestSubstring('pwwkew')).toBe(3);
    });
  });

  describe('Edge cases', () => {
    it('should return 0 for empty string', () => {
      expect(lengthOfLongestSubstring('')).toBe(0);
    });

    it('should return 1 for single character', () => {
      expect(lengthOfLongestSubstring('a')).toBe(1);
    });

    it('should return 2 for "au"', () => {
      expect(lengthOfLongestSubstring('au')).toBe(2);
    });
  });

  describe('All unique characters', () => {
    it('should return full length for "abcdef"', () => {
      expect(lengthOfLongestSubstring('abcdef')).toBe(6);
    });

    it('should return full length for "abcd"', () => {
      expect(lengthOfLongestSubstring('abcd')).toBe(4);
    });
  });

  describe('Spaces and special characters', () => {
    it('should handle spaces " "', () => {
      expect(lengthOfLongestSubstring(' ')).toBe(1);
    });

    it('should handle "a b c"', () => {
      expect(lengthOfLongestSubstring('a b c')).toBe(3); // "a b" or "b c"
    });

    it('should handle special characters "!@#$%"', () => {
      expect(lengthOfLongestSubstring('!@#$%')).toBe(5);
    });

    it('should handle mixed "a1b2c3"', () => {
      expect(lengthOfLongestSubstring('a1b2c3')).toBe(6);
    });
  });

  describe('Complex patterns', () => {
    it('should handle "dvdf"', () => {
      expect(lengthOfLongestSubstring('dvdf')).toBe(3); // "vdf"
    });

    it('should handle "anviaj"', () => {
      expect(lengthOfLongestSubstring('anviaj')).toBe(5); // "nviaj"
    });

    it('should handle repeated pattern "abcabc"', () => {
      expect(lengthOfLongestSubstring('abcabc')).toBe(3);
    });

    it('should handle "tmmzuxt"', () => {
      expect(lengthOfLongestSubstring('tmmzuxt')).toBe(5); // "mzuxt"
    });
  });

  describe('Numbers', () => {
    it('should handle "12345"', () => {
      expect(lengthOfLongestSubstring('12345')).toBe(5);
    });

    it('should handle "11111"', () => {
      expect(lengthOfLongestSubstring('11111')).toBe(1);
    });

    it('should handle "12321"', () => {
      expect(lengthOfLongestSubstring('12321')).toBe(3); // "123" or "321"
    });
  });

  describe('Longer strings', () => {
    it('should handle alphabet', () => {
      expect(lengthOfLongestSubstring('abcdefghijklmnopqrstuvwxyz')).toBe(26);
    });

    it('should handle repeated alphabet', () => {
      const s = 'abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz';
      expect(lengthOfLongestSubstring(s)).toBe(26);
    });
  });

  describe('Boundary conditions', () => {
    it('should handle two same characters "aa"', () => {
      expect(lengthOfLongestSubstring('aa')).toBe(1);
    });

    it('should handle two different characters "ab"', () => {
      expect(lengthOfLongestSubstring('ab')).toBe(2);
    });

    it('should handle repeat at end "abca"', () => {
      expect(lengthOfLongestSubstring('abca')).toBe(3);
    });
  });
});
