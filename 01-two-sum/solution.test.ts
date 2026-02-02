import { describe, it, expect } from 'vitest';
import { twoSum } from './solution';

describe('01 - Two Sum', () => {
  describe('Basic cases', () => {
    it('should find two numbers that sum to target [2,7,11,15] -> 9', () => {
      const result = twoSum([2, 7, 11, 15], 9);
      expect(result.sort()).toEqual([0, 1]);
    });

    it('should find two numbers in middle of array [3,2,4] -> 6', () => {
      const result = twoSum([3, 2, 4], 6);
      expect(result.sort()).toEqual([1, 2]);
    });

    it('should handle duplicate values [3,3] -> 6', () => {
      const result = twoSum([3, 3], 6);
      expect(result.sort()).toEqual([0, 1]);
    });
  });

  describe('Edge cases', () => {
    it('should handle negative numbers [-1,-2,-3,-4,-5] -> -8', () => {
      const result = twoSum([-1, -2, -3, -4, -5], -8);
      expect(result.sort()).toEqual([2, 4]);
    });

    it('should handle mixed positive and negative [-3,4,3,90] -> 0', () => {
      const result = twoSum([-3, 4, 3, 90], 0);
      expect(result.sort()).toEqual([0, 2]);
    });

    it('should handle zero in array [0,4,3,0] -> 0', () => {
      const result = twoSum([0, 4, 3, 0], 0);
      expect(result.sort()).toEqual([0, 3]);
    });

    it('should handle large numbers [1000000000, -1000000000] -> 0', () => {
      const result = twoSum([1000000000, -1000000000], 0);
      expect(result.sort()).toEqual([0, 1]);
    });
  });

  describe('Larger arrays', () => {
    it('should find pair at the end of array', () => {
      const result = twoSum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 19);
      expect(result.sort()).toEqual([8, 9]);
    });

    it('should find pair at the beginning of array', () => {
      const result = twoSum([5, 6, 100, 200, 300, 400], 11);
      expect(result.sort()).toEqual([0, 1]);
    });

    it('should find pair with elements far apart', () => {
      const result = twoSum([1, 5, 3, 7, 2, 8, 4, 6], 9);
      // Multiple valid answers: 1+8, 5+4, 3+6, 7+2
      const [i, j] = result;
      const nums = [1, 5, 3, 7, 2, 8, 4, 6];
      expect(nums[i] + nums[j]).toBe(9);
    });
  });

  describe('Return value format', () => {
    it('should return exactly two indices', () => {
      const result = twoSum([1, 2, 3], 5);
      expect(result).toHaveLength(2);
    });

    it('should return valid indices within array bounds', () => {
      const nums = [2, 7, 11, 15];
      const result = twoSum(nums, 9);
      expect(result[0]).toBeGreaterThanOrEqual(0);
      expect(result[0]).toBeLessThan(nums.length);
      expect(result[1]).toBeGreaterThanOrEqual(0);
      expect(result[1]).toBeLessThan(nums.length);
    });

    it('should return different indices (not same element twice)', () => {
      const result = twoSum([3, 2, 4], 6);
      expect(result[0]).not.toBe(result[1]);
    });
  });
});
