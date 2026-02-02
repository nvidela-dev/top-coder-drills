import { describe, it, expect } from 'vitest';
import { LRUCache } from './solution';

describe('13 - LRU Cache', () => {
  describe('Basic operations', () => {
    it('should handle the example sequence', () => {
      const cache = new LRUCache(2);
      cache.put(1, 1);
      cache.put(2, 2);
      expect(cache.get(1)).toBe(1);
      cache.put(3, 3); // evicts key 2
      expect(cache.get(2)).toBe(-1);
      cache.put(4, 4); // evicts key 1
      expect(cache.get(1)).toBe(-1);
      expect(cache.get(3)).toBe(3);
      expect(cache.get(4)).toBe(4);
    });

    it('should return -1 for missing keys', () => {
      const cache = new LRUCache(2);
      expect(cache.get(1)).toBe(-1);
    });

    it('should store and retrieve a value', () => {
      const cache = new LRUCache(2);
      cache.put(1, 100);
      expect(cache.get(1)).toBe(100);
    });
  });

  describe('Capacity handling', () => {
    it('should evict LRU when capacity exceeded', () => {
      const cache = new LRUCache(1);
      cache.put(1, 1);
      cache.put(2, 2); // evicts 1
      expect(cache.get(1)).toBe(-1);
      expect(cache.get(2)).toBe(2);
    });

    it('should handle capacity of 1', () => {
      const cache = new LRUCache(1);
      cache.put(1, 1);
      expect(cache.get(1)).toBe(1);
      cache.put(2, 2);
      expect(cache.get(1)).toBe(-1);
      expect(cache.get(2)).toBe(2);
    });

    it('should not evict when under capacity', () => {
      const cache = new LRUCache(3);
      cache.put(1, 1);
      cache.put(2, 2);
      expect(cache.get(1)).toBe(1);
      expect(cache.get(2)).toBe(2);
    });
  });

  describe('LRU ordering', () => {
    it('should evict least recently used', () => {
      const cache = new LRUCache(2);
      cache.put(1, 1);
      cache.put(2, 2);
      cache.get(1); // 1 is now most recently used
      cache.put(3, 3); // should evict 2, not 1
      expect(cache.get(1)).toBe(1);
      expect(cache.get(2)).toBe(-1);
      expect(cache.get(3)).toBe(3);
    });

    it('should update LRU on put of existing key', () => {
      const cache = new LRUCache(2);
      cache.put(1, 1);
      cache.put(2, 2);
      cache.put(1, 10); // updates 1, makes it most recent
      cache.put(3, 3); // should evict 2
      expect(cache.get(1)).toBe(10);
      expect(cache.get(2)).toBe(-1);
      expect(cache.get(3)).toBe(3);
    });
  });

  describe('Update existing keys', () => {
    it('should update value of existing key', () => {
      const cache = new LRUCache(2);
      cache.put(1, 1);
      cache.put(1, 10);
      expect(cache.get(1)).toBe(10);
    });

    it('should not increase size when updating', () => {
      const cache = new LRUCache(2);
      cache.put(1, 1);
      cache.put(2, 2);
      cache.put(1, 10); // update, not insert
      cache.put(2, 20); // update, not insert
      expect(cache.get(1)).toBe(10);
      expect(cache.get(2)).toBe(20);
    });
  });

  describe('Edge cases', () => {
    it('should handle zero value', () => {
      const cache = new LRUCache(2);
      cache.put(1, 0);
      expect(cache.get(1)).toBe(0);
    });

    it('should handle large values', () => {
      const cache = new LRUCache(2);
      cache.put(1, 100000);
      expect(cache.get(1)).toBe(100000);
    });

    it('should handle get on empty cache', () => {
      const cache = new LRUCache(2);
      expect(cache.get(1)).toBe(-1);
    });
  });

  describe('Complex sequences', () => {
    it('should handle alternating operations', () => {
      const cache = new LRUCache(2);
      cache.put(2, 1);
      cache.put(1, 1);
      cache.put(2, 3);
      cache.put(4, 1);
      expect(cache.get(1)).toBe(-1);
      expect(cache.get(2)).toBe(3);
    });

    it('should handle multiple evictions', () => {
      const cache = new LRUCache(2);
      cache.put(1, 1);
      cache.put(2, 2);
      cache.put(3, 3); // evict 1
      cache.put(4, 4); // evict 2
      expect(cache.get(1)).toBe(-1);
      expect(cache.get(2)).toBe(-1);
      expect(cache.get(3)).toBe(3);
      expect(cache.get(4)).toBe(4);
    });

    it('should handle get refreshing LRU order', () => {
      const cache = new LRUCache(3);
      cache.put(1, 1);
      cache.put(2, 2);
      cache.put(3, 3);
      cache.get(1); // refresh 1
      cache.get(2); // refresh 2
      cache.put(4, 4); // evict 3 (oldest)
      expect(cache.get(3)).toBe(-1);
      expect(cache.get(1)).toBe(1);
      expect(cache.get(2)).toBe(2);
      expect(cache.get(4)).toBe(4);
    });
  });
});
