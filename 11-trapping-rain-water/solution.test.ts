import { describe, it, expect } from 'vitest';
import { trap } from './solution';

describe('11 - Trapping Rain Water', () => {
  describe('Basic cases', () => {
    it('should return 6 for [0,1,0,2,1,0,1,3,2,1,2,1]', () => {
      expect(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])).toBe(6);
    });

    it('should return 9 for [4,2,0,3,2,5]', () => {
      expect(trap([4, 2, 0, 3, 2, 5])).toBe(9);
    });
  });

  describe('No water trapped', () => {
    it('should return 0 for increasing heights [1,2,3,4]', () => {
      expect(trap([1, 2, 3, 4])).toBe(0);
    });

    it('should return 0 for decreasing heights [4,3,2,1]', () => {
      expect(trap([4, 3, 2, 1])).toBe(0);
    });

    it('should return 0 for single element [5]', () => {
      expect(trap([5])).toBe(0);
    });

    it('should return 0 for two elements [3,4]', () => {
      expect(trap([3, 4])).toBe(0);
    });

    it('should return 0 for flat surface [2,2,2,2]', () => {
      expect(trap([2, 2, 2, 2])).toBe(0);
    });
  });

  describe('Simple pools', () => {
    it('should trap water in simple V shape [2,0,2]', () => {
      expect(trap([2, 0, 2])).toBe(2);
    });

    it('should trap water in [3,0,0,3]', () => {
      expect(trap([3, 0, 0, 3])).toBe(6);
    });

    it('should trap water in [5,2,1,2,1,5]', () => {
      expect(trap([5, 2, 1, 2, 1, 5])).toBe(14);
    });
  });

  describe('Asymmetric cases', () => {
    it('should handle left higher than right [3,0,1]', () => {
      expect(trap([3, 0, 1])).toBe(1);
    });

    it('should handle right higher than left [1,0,3]', () => {
      expect(trap([1, 0, 3])).toBe(1);
    });

    it('should handle [2,0,1,0,2]', () => {
      expect(trap([2, 0, 1, 0, 2])).toBe(5);
    });
  });

  describe('Multiple pools', () => {
    it('should handle multiple separate pools', () => {
      expect(trap([3, 0, 3, 0, 3])).toBe(6);
    });

    it('should handle complex terrain [5,1,3,1,5,1,3,1,5]', () => {
      // Pool 1: between first 5 and middle 5 -> min(5,5)-1 + min(5,5)-3 + min(5,5)-1 = 4+2+4=10...
      // Actually need to calculate properly
      expect(trap([5, 1, 3, 1, 5, 1, 3, 1, 5])).toBe(20);
    });
  });

  describe('Edge cases', () => {
    it('should return 0 for empty array', () => {
      expect(trap([])).toBe(0);
    });

    it('should handle all zeros [0,0,0,0]', () => {
      expect(trap([0, 0, 0, 0])).toBe(0);
    });

    it('should handle peak in middle [1,2,3,2,1]', () => {
      expect(trap([1, 2, 3, 2, 1])).toBe(0);
    });
  });

  describe('Large values', () => {
    it('should handle large heights [100000,0,100000]', () => {
      expect(trap([100000, 0, 100000])).toBe(100000);
    });
  });

  describe('Complex patterns', () => {
    it('should handle stairs up then down', () => {
      expect(trap([1, 2, 3, 4, 3, 2, 1])).toBe(0);
    });

    it('should handle [0,1,0,2,1,0,1,3,2,1,2,1] step by step', () => {
      // Position 2: min(1,3) - 0 = 1
      // Position 4: min(2,3) - 1 = 1
      // Position 5: min(2,3) - 0 = 2
      // Position 6: min(2,3) - 1 = 1
      // Position 9: min(3,2) - 1 = 1
      // Total: 1+1+2+1+1 = 6
      expect(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])).toBe(6);
    });
  });
});
