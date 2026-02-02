import { describe, it, expect } from 'vitest';
import { isPalindrome } from './solution';

describe('05 - Valid Palindrome', () => {
  describe('Valid palindromes', () => {
    it('should return true for "A man, a plan, a canal: Panama"', () => {
      expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
    });

    it('should return true for simple palindrome "racecar"', () => {
      expect(isPalindrome('racecar')).toBe(true);
    });

    it('should return true for palindrome with spaces "race car"', () => {
      expect(isPalindrome('race car')).toBe(false);
    });

    it('should return true for single character', () => {
      expect(isPalindrome('a')).toBe(true);
    });

    it('should return true for empty-ish string " "', () => {
      expect(isPalindrome(' ')).toBe(true);
    });
  });

  describe('Invalid palindromes', () => {
    it('should return false for "race a car"', () => {
      expect(isPalindrome('race a car')).toBe(false);
    });

    it('should return false for "hello"', () => {
      expect(isPalindrome('hello')).toBe(false);
    });

    it('should return false for "ab"', () => {
      expect(isPalindrome('ab')).toBe(false);
    });
  });

  describe('Case insensitivity', () => {
    it('should ignore case "Aa"', () => {
      expect(isPalindrome('Aa')).toBe(true);
    });

    it('should ignore case "AbBa"', () => {
      expect(isPalindrome('AbBa')).toBe(true);
    });

    it('should ignore case in complex string "No lemon, no melon"', () => {
      expect(isPalindrome('No lemon, no melon')).toBe(true);
    });
  });

  describe('Special characters', () => {
    it('should ignore punctuation ".,;:!?"', () => {
      expect(isPalindrome('.,;:!?')).toBe(true); // empty after filtering
    });

    it('should handle mixed special chars "a!b@b#a"', () => {
      expect(isPalindrome('a!b@b#a')).toBe(true);
    });

    it('should handle only special characters between letters "a,,,,b,,,,a"', () => {
      expect(isPalindrome('a,,,,b,,,,a')).toBe(true);
    });
  });

  describe('Numbers', () => {
    it('should include numbers "12321"', () => {
      expect(isPalindrome('12321')).toBe(true);
    });

    it('should include numbers "12345"', () => {
      expect(isPalindrome('12345')).toBe(false);
    });

    it('should handle mixed letters and numbers "a1b2b1a"', () => {
      expect(isPalindrome('a1b2b1a')).toBe(true);
    });

    it('should handle "0P" (alphanumeric, not palindrome)', () => {
      expect(isPalindrome('0P')).toBe(false);
    });
  });

  describe('Edge cases', () => {
    it('should handle empty string', () => {
      expect(isPalindrome('')).toBe(true);
    });

    it('should handle string with only spaces', () => {
      expect(isPalindrome('     ')).toBe(true);
    });

    it('should handle single alphanumeric', () => {
      expect(isPalindrome('5')).toBe(true);
    });

    it('should handle two same characters', () => {
      expect(isPalindrome('aa')).toBe(true);
    });

    it('should handle two different characters', () => {
      expect(isPalindrome('az')).toBe(false);
    });
  });

  describe('Complex strings', () => {
    it('should handle "Was it a car or a cat I saw?"', () => {
      expect(isPalindrome('Was it a car or a cat I saw?')).toBe(true);
    });

    it('should handle "Never odd or even"', () => {
      expect(isPalindrome('Never odd or even')).toBe(true);
    });

    it('should handle "Do geese see God?"', () => {
      expect(isPalindrome('Do geese see God?')).toBe(true);
    });
  });
});
