import { describe, it, expect } from 'vitest';
import { TreeNode, serialize, deserialize } from './solution';

// Helper to create a tree from an array (level-order with nulls)
function arrayToTree(arr: (number | null)[]): TreeNode | null {
  if (arr.length === 0 || arr[0] === null) return null;

  const root = new TreeNode(arr[0]);
  const queue: (TreeNode | null)[] = [root];
  let i = 1;

  while (i < arr.length) {
    const node = queue.shift();
    if (node === null) continue;

    if (i < arr.length) {
      if (arr[i] !== null) {
        node.left = new TreeNode(arr[i] as number);
        queue.push(node.left);
      } else {
        queue.push(null);
      }
      i++;
    }

    if (i < arr.length) {
      if (arr[i] !== null) {
        node.right = new TreeNode(arr[i] as number);
        queue.push(node.right);
      } else {
        queue.push(null);
      }
      i++;
    }
  }

  return root;
}

// Helper to compare two trees
function treesEqual(a: TreeNode | null, b: TreeNode | null): boolean {
  if (a === null && b === null) return true;
  if (a === null || b === null) return false;
  return a.val === b.val && treesEqual(a.left, b.left) && treesEqual(a.right, b.right);
}

describe('15 - Serialize and Deserialize Binary Tree', () => {
  describe('Basic round-trip', () => {
    it('should serialize and deserialize [1,2,3,null,null,4,5]', () => {
      const original = arrayToTree([1, 2, 3, null, null, 4, 5]);
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(treesEqual(original, deserialized)).toBe(true);
    });

    it('should handle empty tree', () => {
      const original: TreeNode | null = null;
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(deserialized).toBe(null);
    });

    it('should handle single node', () => {
      const original = new TreeNode(1);
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(treesEqual(original, deserialized)).toBe(true);
    });
  });

  describe('Tree structures', () => {
    it('should handle left-skewed tree', () => {
      const original = arrayToTree([1, 2, null, 3, null, 4, null]);
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(treesEqual(original, deserialized)).toBe(true);
    });

    it('should handle right-skewed tree', () => {
      const original = arrayToTree([1, null, 2, null, 3, null, 4]);
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(treesEqual(original, deserialized)).toBe(true);
    });

    it('should handle complete binary tree', () => {
      const original = arrayToTree([1, 2, 3, 4, 5, 6, 7]);
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(treesEqual(original, deserialized)).toBe(true);
    });
  });

  describe('Node values', () => {
    it('should handle negative values', () => {
      const original = arrayToTree([-1, -2, -3]);
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(treesEqual(original, deserialized)).toBe(true);
    });

    it('should handle zero value', () => {
      const original = arrayToTree([0, 0, 0]);
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(treesEqual(original, deserialized)).toBe(true);
    });

    it('should handle mixed positive and negative', () => {
      const original = arrayToTree([0, -5, 10, -3, 2, null, 15]);
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(treesEqual(original, deserialized)).toBe(true);
    });

    it('should handle boundary values', () => {
      const original = arrayToTree([-1000, 1000, -1000]);
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(treesEqual(original, deserialized)).toBe(true);
    });
  });

  describe('Irregular shapes', () => {
    it('should handle [1,2,3,4]', () => {
      const original = arrayToTree([1, 2, 3, 4]);
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(treesEqual(original, deserialized)).toBe(true);
    });

    it('should handle [1,null,2,3]', () => {
      const original = arrayToTree([1, null, 2, 3]);
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(treesEqual(original, deserialized)).toBe(true);
    });

    it('should handle sparse tree with many nulls', () => {
      const original = arrayToTree([1, 2, 3, null, 4, null, 5]);
      const serialized = serialize(original);
      const deserialized = deserialize(serialized);
      expect(treesEqual(original, deserialized)).toBe(true);
    });
  });

  describe('Multiple serializations', () => {
    it('should produce same result for same tree', () => {
      const tree1 = arrayToTree([1, 2, 3]);
      const tree2 = arrayToTree([1, 2, 3]);
      expect(serialize(tree1)).toBe(serialize(tree2));
    });

    it('should produce different result for different trees', () => {
      const tree1 = arrayToTree([1, 2, 3]);
      const tree2 = arrayToTree([1, 3, 2]);
      // They might have different serializations, or at least deserialize to different trees
      const d1 = deserialize(serialize(tree1));
      const d2 = deserialize(serialize(tree2));
      expect(treesEqual(d1, d2)).toBe(false);
    });
  });

  describe('Serialization format', () => {
    it('should return a string from serialize', () => {
      const tree = arrayToTree([1, 2, 3]);
      const result = serialize(tree);
      expect(typeof result).toBe('string');
    });

    it('should accept string in deserialize', () => {
      const tree = arrayToTree([1, 2, 3]);
      const serialized = serialize(tree);
      expect(() => deserialize(serialized)).not.toThrow();
    });
  });
});
