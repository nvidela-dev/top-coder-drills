import { describe, it, expect } from 'vitest';
import { merge } from './solution';

describe('03 - Merge Sorted Arrays', () => {
  describe('Basic cases', () => {
    it('should merge [1,2,3] and [2,5,6]', () => {
      const nums1 = [1, 2, 3, 0, 0, 0];
      merge(nums1, 3, [2, 5, 6], 3);
      expect(nums1).toEqual([1, 2, 2, 3, 5, 6]);
    });

    it('should handle single element arrays', () => {
      const nums1 = [1, 0];
      merge(nums1, 1, [2], 1);
      expect(nums1).toEqual([1, 2]);
    });

    it('should handle when nums2 elements come first', () => {
      const nums1 = [4, 5, 6, 0, 0, 0];
      merge(nums1, 3, [1, 2, 3], 3);
      expect(nums1).toEqual([1, 2, 3, 4, 5, 6]);
    });
  });

  describe('Edge cases', () => {
    it('should handle empty nums2', () => {
      const nums1 = [1];
      merge(nums1, 1, [], 0);
      expect(nums1).toEqual([1]);
    });

    it('should handle empty nums1 (m=0)', () => {
      const nums1 = [0];
      merge(nums1, 0, [1], 1);
      expect(nums1).toEqual([1]);
    });

    it('should handle multiple zeros from nums2', () => {
      const nums1 = [0, 0, 0];
      merge(nums1, 0, [0, 0, 0], 3);
      expect(nums1).toEqual([0, 0, 0]);
    });
  });

  describe('Duplicate handling', () => {
    it('should handle duplicates across arrays', () => {
      const nums1 = [1, 2, 2, 0, 0, 0];
      merge(nums1, 3, [2, 2, 3], 3);
      expect(nums1).toEqual([1, 2, 2, 2, 2, 3]);
    });

    it('should handle all same values', () => {
      const nums1 = [5, 5, 5, 0, 0, 0];
      merge(nums1, 3, [5, 5, 5], 3);
      expect(nums1).toEqual([5, 5, 5, 5, 5, 5]);
    });
  });

  describe('Negative numbers', () => {
    it('should handle negative numbers', () => {
      const nums1 = [-3, -1, 0, 0, 0];
      merge(nums1, 2, [-2, 1, 2], 3);
      expect(nums1).toEqual([-3, -2, -1, 1, 2]);
    });

    it('should handle all negative numbers', () => {
      const nums1 = [-5, -3, -1, 0, 0, 0];
      merge(nums1, 3, [-4, -2, 0], 3);
      expect(nums1).toEqual([-5, -4, -3, -2, -1, 0]);
    });
  });

  describe('Larger arrays', () => {
    it('should merge larger arrays correctly', () => {
      const nums1 = [1, 3, 5, 7, 9, 0, 0, 0, 0, 0];
      merge(nums1, 5, [2, 4, 6, 8, 10], 5);
      expect(nums1).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    it('should handle interleaved elements', () => {
      const nums1 = [1, 4, 7, 10, 0, 0, 0, 0];
      merge(nums1, 4, [2, 5, 8, 11], 4);
      expect(nums1).toEqual([1, 2, 4, 5, 7, 8, 10, 11]);
    });
  });

  describe('In-place modification', () => {
    it('should modify nums1 in place (same reference)', () => {
      const nums1 = [1, 2, 3, 0, 0, 0];
      const original = nums1;
      merge(nums1, 3, [4, 5, 6], 3);
      expect(nums1).toBe(original);
    });
  });
});
