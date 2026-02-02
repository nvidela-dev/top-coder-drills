import { describe, it, expect } from 'vitest';
import { ladderLength } from './solution';

describe('14 - Word Ladder', () => {
  describe('Basic cases', () => {
    it('should return 5 for hit->cog with full path available', () => {
      expect(ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog'])).toBe(5);
    });

    it('should return 0 when endWord not in wordList', () => {
      expect(ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log'])).toBe(0);
    });
  });

  describe('No path exists', () => {
    it('should return 0 when no transformation possible', () => {
      expect(ladderLength('abc', 'xyz', ['abd', 'abe'])).toBe(0);
    });

    it('should return 0 with empty wordList', () => {
      expect(ladderLength('hit', 'cog', [])).toBe(0);
    });

    it('should return 0 when words are disconnected', () => {
      expect(ladderLength('a', 'c', ['b'])).toBe(0);
    });
  });

  describe('Direct transformation', () => {
    it('should return 2 for direct one-letter change', () => {
      expect(ladderLength('hit', 'hot', ['hot'])).toBe(2);
    });

    it('should return 2 for single letter words', () => {
      expect(ladderLength('a', 'b', ['b'])).toBe(2);
    });
  });

  describe('Multiple paths', () => {
    it('should find shortest path when multiple exist', () => {
      // hit -> hot -> dot -> dog -> cog (5)
      // hit -> hot -> lot -> log -> cog (5)
      expect(ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog'])).toBe(5);
    });

    it('should handle parallel paths of same length', () => {
      expect(ladderLength('aa', 'bb', ['ab', 'ba', 'bb'])).toBe(3);
    });
  });

  describe('Edge cases', () => {
    it('should handle when beginWord equals a word in list', () => {
      expect(ladderLength('hot', 'dog', ['hot', 'dot', 'dog'])).toBe(3);
    });

    it('should handle longer words', () => {
      expect(ladderLength('game', 'came', ['came'])).toBe(2);
    });

    it('should handle when path requires visiting many words', () => {
      expect(ladderLength('a', 'e', ['b', 'c', 'd', 'e'])).toBe(5);
    });
  });

  describe('Complex scenarios', () => {
    it('should not get stuck in cycles', () => {
      // Could cycle: hit -> hot -> hit -> hot...
      expect(ladderLength('hit', 'cog', ['hot', 'hit', 'dot', 'dog', 'cog'])).toBe(5);
    });

    it('should handle dead ends gracefully', () => {
      // has dead end: hit -> hat (dead end)
      expect(ladderLength('hit', 'cog', ['hot', 'hat', 'dot', 'dog', 'cog'])).toBe(5);
    });
  });

  describe('Single letter words', () => {
    it('should handle single letter transformation', () => {
      expect(ladderLength('a', 'c', ['a', 'b', 'c'])).toBe(3);
    });

    it('should return 0 for impossible single letter', () => {
      expect(ladderLength('a', 'z', ['b', 'c'])).toBe(0);
    });
  });

  describe('Longer transformations', () => {
    it('should find path of length 6', () => {
      expect(ladderLength('sand', 'acne', ['sand', 'sane', 'acne'])).toBe(3);
    });

    it('should handle five letter words', () => {
      expect(ladderLength('start', 'stars', ['stars'])).toBe(2);
    });
  });

  describe('Return value semantics', () => {
    it('should count both begin and end words', () => {
      // begin(1) -> intermediate(2) -> end(3) = 3 words
      expect(ladderLength('ab', 'cb', ['ab', 'bb', 'cb'])).toBe(3);
    });

    it('should return word count not edge count', () => {
      // hit(1) -> hot(2) = 2 words, 1 edge
      expect(ladderLength('hit', 'hot', ['hot'])).toBe(2);
    });
  });
});
