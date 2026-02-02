import { describe, it, expect } from 'vitest';
import { groupAnagrams } from './solution';

// Helper to normalize results for comparison
function normalize(groups: string[][]): string {
  return groups
    .map(group => [...group].sort().join(','))
    .sort()
    .join('|');
}

describe('09 - Group Anagrams', () => {
  describe('Basic cases', () => {
    it('should group ["eat","tea","tan","ate","nat","bat"]', () => {
      const result = groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']);
      const expected = [['bat'], ['nat', 'tan'], ['ate', 'eat', 'tea']];
      expect(normalize(result)).toBe(normalize(expected));
    });

    it('should handle empty string [""]', () => {
      const result = groupAnagrams(['']);
      expect(normalize(result)).toBe(normalize([['']]));
    });

    it('should handle single character ["a"]', () => {
      const result = groupAnagrams(['a']);
      expect(normalize(result)).toBe(normalize([['a']]));
    });
  });

  describe('No anagrams', () => {
    it('should return each string in its own group', () => {
      const result = groupAnagrams(['abc', 'def', 'ghi']);
      const expected = [['abc'], ['def'], ['ghi']];
      expect(normalize(result)).toBe(normalize(expected));
    });

    it('should handle single element array', () => {
      const result = groupAnagrams(['hello']);
      expect(normalize(result)).toBe(normalize([['hello']]));
    });
  });

  describe('All anagrams', () => {
    it('should group all anagrams together', () => {
      const result = groupAnagrams(['abc', 'bca', 'cab', 'acb']);
      expect(result).toHaveLength(1);
      expect(result[0].sort()).toEqual(['abc', 'acb', 'bca', 'cab']);
    });

    it('should handle two-letter anagrams', () => {
      const result = groupAnagrams(['ab', 'ba', 'ab', 'ba']);
      expect(result).toHaveLength(1);
      expect(result[0].sort()).toEqual(['ab', 'ab', 'ba', 'ba']);
    });
  });

  describe('Duplicate strings', () => {
    it('should handle duplicate strings', () => {
      const result = groupAnagrams(['a', 'a', 'a']);
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(['a', 'a', 'a']);
    });

    it('should handle duplicates across groups', () => {
      const result = groupAnagrams(['eat', 'eat', 'bat', 'bat']);
      const expected = [['eat', 'eat'], ['bat', 'bat']];
      expect(normalize(result)).toBe(normalize(expected));
    });
  });

  describe('Different lengths', () => {
    it('should separate by length ["a","ab","abc"]', () => {
      const result = groupAnagrams(['a', 'ab', 'abc']);
      expect(result).toHaveLength(3);
    });

    it('should group same-length anagrams ["ab","ba","abc","cba"]', () => {
      const result = groupAnagrams(['ab', 'ba', 'abc', 'cba']);
      const expected = [['ab', 'ba'], ['abc', 'cba']];
      expect(normalize(result)).toBe(normalize(expected));
    });
  });

  describe('Edge cases', () => {
    it('should handle empty strings mixed with non-empty', () => {
      const result = groupAnagrams(['', 'a', '']);
      const expected = [['', ''], ['a']];
      expect(normalize(result)).toBe(normalize(expected));
    });

    it('should handle long anagrams', () => {
      const result = groupAnagrams(['listen', 'silent', 'enlist', 'inlets']);
      expect(result).toHaveLength(1);
      expect(result[0].sort()).toEqual(['enlist', 'inlets', 'listen', 'silent']);
    });
  });

  describe('Result format', () => {
    it('should return array of arrays', () => {
      const result = groupAnagrams(['a', 'b']);
      expect(Array.isArray(result)).toBe(true);
      result.forEach(group => {
        expect(Array.isArray(group)).toBe(true);
      });
    });

    it('should include all input strings exactly once', () => {
      const input = ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'];
      const result = groupAnagrams(input);
      const flattened = result.flat().sort();
      expect(flattened).toEqual([...input].sort());
    });
  });

  describe('Complex cases', () => {
    it('should handle words with repeated letters', () => {
      const result = groupAnagrams(['aab', 'aba', 'baa', 'abb']);
      const expected = [['aab', 'aba', 'baa'], ['abb']];
      expect(normalize(result)).toBe(normalize(expected));
    });

    it('should handle palindromes', () => {
      const result = groupAnagrams(['deed', 'dede', 'eded']);
      // deed and dede are not anagrams (deed has 2 d's and 2 e's, dede has 2 d's and 2 e's)
      // Actually they are! Both have d:2, e:2
      // eded also has d:1, e:2, d:1 -> d:2, e:2
      expect(result).toHaveLength(1);
    });
  });
});
