import { describe, it, expect } from 'vitest';
import { maxArea } from './solution';

describe('08 - Container With Most Water', () => {
  describe('Basic cases', () => {
    it('should return 49 for [1,8,6,2,5,4,8,3,7]', () => {
      expect(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])).toBe(49);
    });

    it('should return 1 for [1,1]', () => {
      expect(maxArea([1, 1])).toBe(1);
    });
  });

  describe('Simple patterns', () => {
    it('should handle increasing heights [1,2,3,4,5]', () => {
      expect(maxArea([1, 2, 3, 4, 5])).toBe(6); // min(2,5) * 3 or similar
    });

    it('should handle decreasing heights [5,4,3,2,1]', () => {
      expect(maxArea([5, 4, 3, 2, 1])).toBe(6);
    });

    it('should handle uniform heights [3,3,3,3]', () => {
      expect(maxArea([3, 3, 3, 3])).toBe(9); // 3 * 3
    });
  });

  describe('Edge cases', () => {
    it('should handle two elements [4,3]', () => {
      expect(maxArea([4, 3])).toBe(3);
    });

    it('should handle zeros [0,2]', () => {
      expect(maxArea([0, 2])).toBe(0);
    });

    it('should handle zero in middle [2,0,2]', () => {
      expect(maxArea([2, 0, 2])).toBe(4);
    });
  });

  describe('Tallest at ends', () => {
    it('should handle tallest at both ends [10,1,1,1,10]', () => {
      expect(maxArea([10, 1, 1, 1, 10])).toBe(40); // 10 * 4
    });

    it('should handle [5,1,1,1,5]', () => {
      expect(maxArea([5, 1, 1, 1, 5])).toBe(20);
    });
  });

  describe('Tallest in middle', () => {
    it('should handle peak in middle [1,2,4,3]', () => {
      expect(maxArea([1, 2, 4, 3])).toBe(4); // lines at index 1 and 3
    });

    it('should handle [1,3,2,5,2,3,1]', () => {
      expect(maxArea([1, 3, 2, 5, 2, 3, 1])).toBe(12); // 3 * 4 (indices 1 and 5)
    });
  });

  describe('Various patterns', () => {
    it('should handle [1,2,1]', () => {
      expect(maxArea([1, 2, 1])).toBe(2);
    });

    it('should handle [2,3,4,5,18,17,6]', () => {
      expect(maxArea([2, 3, 4, 5, 18, 17, 6])).toBe(17);
    });

    it('should handle alternating [1,8,1,8,1,8]', () => {
      expect(maxArea([1, 8, 1, 8, 1, 8])).toBe(32); // 8 * 4 (indices 1 and 5)
    });
  });

  describe('Large values', () => {
    it('should handle large heights [10000,10000]', () => {
      expect(maxArea([10000, 10000])).toBe(10000);
    });

    it('should handle [1,10000,10000,1]', () => {
      expect(maxArea([1, 10000, 10000, 1])).toBe(10000);
    });
  });

  describe('Longer arrays', () => {
    it('should handle array of 10 ones', () => {
      expect(maxArea([1, 1, 1, 1, 1, 1, 1, 1, 1, 1])).toBe(9);
    });

    it('should find optimal in longer array', () => {
      expect(maxArea([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])).toBe(25);
    });
  });
});
