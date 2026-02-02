import { describe, it, expect } from 'vitest';
import { maxProfit } from './solution';

describe('04 - Best Time to Buy and Sell Stock', () => {
  describe('Basic cases', () => {
    it('should find profit in [7,1,5,3,6,4]', () => {
      expect(maxProfit([7, 1, 5, 3, 6, 4])).toBe(5);
    });

    it('should return 0 for decreasing prices [7,6,4,3,1]', () => {
      expect(maxProfit([7, 6, 4, 3, 1])).toBe(0);
    });

    it('should find profit with buy at start [1,2,3,4,5]', () => {
      expect(maxProfit([1, 2, 3, 4, 5])).toBe(4);
    });
  });

  describe('Edge cases', () => {
    it('should handle single element array', () => {
      expect(maxProfit([5])).toBe(0);
    });

    it('should handle two elements with profit', () => {
      expect(maxProfit([1, 5])).toBe(4);
    });

    it('should handle two elements without profit', () => {
      expect(maxProfit([5, 1])).toBe(0);
    });

    it('should handle all same prices', () => {
      expect(maxProfit([3, 3, 3, 3, 3])).toBe(0);
    });
  });

  describe('Complex patterns', () => {
    it('should find max profit not at endpoints', () => {
      expect(maxProfit([3, 2, 6, 5, 0, 3])).toBe(4); // buy at 2, sell at 6
    });

    it('should handle multiple peaks', () => {
      expect(maxProfit([1, 4, 2, 7, 3, 9])).toBe(8); // buy at 1, sell at 9
    });

    it('should handle valley then peak pattern', () => {
      expect(maxProfit([5, 2, 8, 1, 9])).toBe(8); // buy at 1, sell at 9
    });

    it('should choose optimal buy point', () => {
      expect(maxProfit([2, 1, 4, 5, 2, 9, 7])).toBe(8); // buy at 1, sell at 9
    });
  });

  describe('Boundary values', () => {
    it('should handle price of 0', () => {
      expect(maxProfit([0, 5, 0, 10])).toBe(10);
    });

    it('should handle large prices', () => {
      expect(maxProfit([10000, 1, 10000])).toBe(9999);
    });

    it('should handle minimum at end', () => {
      expect(maxProfit([5, 4, 3, 2, 1])).toBe(0);
    });

    it('should handle maximum at start', () => {
      expect(maxProfit([10, 1, 2, 3, 4])).toBe(3);
    });
  });

  describe('Larger arrays', () => {
    it('should handle larger array efficiently', () => {
      const prices = Array.from({ length: 1000 }, (_, i) => (i % 100));
      const result = maxProfit(prices);
      expect(result).toBe(99); // min is 0, max after it is 99
    });

    it('should handle zigzag pattern', () => {
      expect(maxProfit([1, 5, 2, 6, 3, 7, 4, 8])).toBe(7); // buy at 1, sell at 8
    });
  });
});
