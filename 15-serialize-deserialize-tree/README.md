# 15 - Serialize and Deserialize Binary Tree

**Difficulty:** Advanced
**Time:** 40-50 minutes
**Topics:** Trees, DFS/BFS, Design, Recursion

## Problem

Serialization is the process of converting a data structure or object into a sequence of bits so that it can be stored in a file or memory buffer, or transmitted across a network connection link to be reconstructed later.

Design an algorithm to serialize and deserialize a binary tree. There is no restriction on how your serialization/deserialization algorithm should work. You just need to ensure that a binary tree can be serialized to a string and this string can be deserialized to the original tree structure.

## Examples

```
Input: root = [1,2,3,null,null,4,5]
    1
   / \
  2   3
     / \
    4   5

Output: [1,2,3,null,null,4,5]

Input: root = []
Output: []
```

## Constraints

- The number of nodes in the tree is in the range `[0, 10^4]`
- `-1000 <= Node.val <= 1000`

## Requirements

- [ ] Implement `TreeNode` class with `val`, `left`, and `right` properties
- [ ] Implement `serialize(root: TreeNode | null): string`
- [ ] Implement `deserialize(data: string): TreeNode | null`
- [ ] Ensure `deserialize(serialize(root))` recreates the original tree

## Hints

<details>
<summary>Hint 1</summary>
Use preorder traversal (root, left, right) for serialization. Mark null nodes with a special character like "null" or "#".
</details>

<details>
<summary>Hint 2</summary>
For deserialization, process the serialized string in the same order (preorder). Use recursion to rebuild the tree.
</details>

<details>
<summary>Hint 3</summary>
Alternative: Use BFS (level-order traversal) with a queue. This is more intuitive for some but requires careful null handling.
</details>

## Run Tests

```bash
npm test -- 15-serialize-deserialize-tree
```
