import { describe, it, expect } from 'vitest';
import { threeSum } from './solution';

// Helper to normalize results for comparison
function normalize(result: number[][]): string {
  return result
    .map(triplet => [...triplet].sort((a, b) => a - b).join(','))
    .sort()
    .join('|');
}

describe('06 - Three Sum', () => {
  describe('Basic cases', () => {
    it('should find triplets in [-1,0,1,2,-1,-4]', () => {
      const result = threeSum([-1, 0, 1, 2, -1, -4]);
      expect(normalize(result)).toBe(normalize([[-1, -1, 2], [-1, 0, 1]]));
    });

    it('should return empty for [0,1,1]', () => {
      expect(threeSum([0, 1, 1])).toEqual([]);
    });

    it('should find [0,0,0] for all zeros', () => {
      const result = threeSum([0, 0, 0]);
      expect(normalize(result)).toBe(normalize([[0, 0, 0]]));
    });
  });

  describe('No valid triplets', () => {
    it('should return empty for [1,2,3]', () => {
      expect(threeSum([1, 2, 3])).toEqual([]);
    });

    it('should return empty for all positive numbers', () => {
      expect(threeSum([1, 2, 3, 4, 5])).toEqual([]);
    });

    it('should return empty for all negative numbers', () => {
      expect(threeSum([-1, -2, -3, -4, -5])).toEqual([]);
    });
  });

  describe('Duplicate handling', () => {
    it('should not return duplicate triplets', () => {
      const result = threeSum([-1, -1, -1, 2, 2, 2]);
      expect(normalize(result)).toBe(normalize([[-1, -1, 2]]));
    });

    it('should handle many duplicates [-2,0,0,2,2]', () => {
      const result = threeSum([-2, 0, 0, 2, 2]);
      expect(normalize(result)).toBe(normalize([[-2, 0, 2]]));
    });

    it('should handle [0,0,0,0]', () => {
      const result = threeSum([0, 0, 0, 0]);
      expect(normalize(result)).toBe(normalize([[0, 0, 0]]));
    });
  });

  describe('Multiple valid triplets', () => {
    it('should find all triplets in [-2,-1,0,1,2,3]', () => {
      const result = threeSum([-2, -1, 0, 1, 2, 3]);
      expect(normalize(result)).toBe(normalize([
        [-2, -1, 3],
        [-2, 0, 2],
        [-1, 0, 1]
      ]));
    });

    it('should find triplets in [-4,-2,-1,0,1,2,3,4]', () => {
      const result = threeSum([-4, -2, -1, 0, 1, 2, 3, 4]);
      expect(normalize(result)).toBe(normalize([
        [-4, 0, 4],
        [-4, 1, 3],
        [-2, -1, 3],
        [-2, 0, 2],
        [-1, 0, 1]
      ]));
    });
  });

  describe('Edge cases', () => {
    it('should return empty for array of length 3 with no solution', () => {
      expect(threeSum([1, 1, 1])).toEqual([]);
    });

    it('should handle exactly 3 elements that sum to zero', () => {
      const result = threeSum([-1, 0, 1]);
      expect(normalize(result)).toBe(normalize([[-1, 0, 1]]));
    });

    it('should handle large values', () => {
      const result = threeSum([-100000, 0, 100000]);
      expect(normalize(result)).toBe(normalize([[-100000, 0, 100000]]));
    });
  });

  describe('Result format', () => {
    it('should return array of arrays', () => {
      const result = threeSum([-1, 0, 1]);
      expect(Array.isArray(result)).toBe(true);
      expect(Array.isArray(result[0])).toBe(true);
    });

    it('should return triplets of length 3', () => {
      const result = threeSum([-1, 0, 1, 2, -1, -4]);
      result.forEach(triplet => {
        expect(triplet).toHaveLength(3);
      });
    });

    it('each triplet should sum to zero', () => {
      const result = threeSum([-1, 0, 1, 2, -1, -4]);
      result.forEach(triplet => {
        expect(triplet[0] + triplet[1] + triplet[2]).toBe(0);
      });
    });
  });
});
