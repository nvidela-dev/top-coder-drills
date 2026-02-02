import { describe, it, expect } from 'vitest';
import { merge } from './solution';

describe('10 - Merge Intervals', () => {
  describe('Basic cases', () => {
    it('should merge [[1,3],[2,6],[8,10],[15,18]]', () => {
      const result = merge([[1, 3], [2, 6], [8, 10], [15, 18]]);
      expect(result).toEqual([[1, 6], [8, 10], [15, 18]]);
    });

    it('should merge touching intervals [[1,4],[4,5]]', () => {
      const result = merge([[1, 4], [4, 5]]);
      expect(result).toEqual([[1, 5]]);
    });
  });

  describe('No overlapping', () => {
    it('should return same intervals when no overlap', () => {
      const result = merge([[1, 2], [4, 5], [7, 8]]);
      expect(result).toEqual([[1, 2], [4, 5], [7, 8]]);
    });

    it('should handle single interval', () => {
      const result = merge([[1, 5]]);
      expect(result).toEqual([[1, 5]]);
    });
  });

  describe('All overlapping', () => {
    it('should merge all into one interval', () => {
      const result = merge([[1, 4], [2, 5], [3, 6]]);
      expect(result).toEqual([[1, 6]]);
    });

    it('should merge nested intervals', () => {
      const result = merge([[1, 10], [2, 5], [3, 7]]);
      expect(result).toEqual([[1, 10]]);
    });
  });

  describe('Unsorted input', () => {
    it('should handle unsorted intervals', () => {
      const result = merge([[3, 4], [1, 2], [5, 6]]);
      expect(result).toEqual([[1, 2], [3, 4], [5, 6]]);
    });

    it('should merge unsorted overlapping intervals', () => {
      const result = merge([[2, 6], [1, 3], [15, 18], [8, 10]]);
      expect(result).toEqual([[1, 6], [8, 10], [15, 18]]);
    });
  });

  describe('Edge cases', () => {
    it('should handle same start different end', () => {
      const result = merge([[1, 5], [1, 3]]);
      expect(result).toEqual([[1, 5]]);
    });

    it('should handle identical intervals', () => {
      const result = merge([[1, 5], [1, 5]]);
      expect(result).toEqual([[1, 5]]);
    });

    it('should handle point intervals (start == end)', () => {
      const result = merge([[1, 1], [2, 2]]);
      expect(result).toEqual([[1, 1], [2, 2]]);
    });

    it('should merge point with range', () => {
      const result = merge([[1, 1], [1, 3]]);
      expect(result).toEqual([[1, 3]]);
    });
  });

  describe('Complex overlaps', () => {
    it('should handle chain of overlaps', () => {
      const result = merge([[1, 2], [2, 3], [3, 4], [4, 5]]);
      expect(result).toEqual([[1, 5]]);
    });

    it('should handle partial overlaps', () => {
      const result = merge([[1, 4], [2, 3]]);
      expect(result).toEqual([[1, 4]]);
    });

    it('should handle multiple merge groups', () => {
      const result = merge([[1, 3], [2, 4], [6, 8], [7, 9]]);
      expect(result).toEqual([[1, 4], [6, 9]]);
    });
  });

  describe('Boundary values', () => {
    it('should handle zero start', () => {
      const result = merge([[0, 1], [2, 3]]);
      expect(result).toEqual([[0, 1], [2, 3]]);
    });

    it('should handle large values', () => {
      const result = merge([[0, 10000], [5000, 10000]]);
      expect(result).toEqual([[0, 10000]]);
    });
  });

  describe('Result format', () => {
    it('should return sorted result by start', () => {
      const result = merge([[5, 6], [1, 2], [3, 4]]);
      for (let i = 1; i < result.length; i++) {
        expect(result[i][0]).toBeGreaterThan(result[i - 1][1]);
      }
    });

    it('should return non-overlapping intervals', () => {
      const result = merge([[1, 3], [2, 6], [8, 10], [15, 18]]);
      for (let i = 1; i < result.length; i++) {
        expect(result[i][0]).toBeGreaterThan(result[i - 1][1]);
      }
    });
  });
});
