/**
 * Definition for a binary tree node.
 */
export class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;

  constructor(val: number = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

/**
 * Serialize a binary tree to a string.
 *
 * @param root - Root node of the binary tree
 * @returns String representation of the tree
 */
export function serialize(root: TreeNode | null): string {
  // TODO: Implement your solution here
  throw new Error('Not implemented');
}

/**
 * Deserialize a string to a binary tree.
 *
 * @param data - String representation of a binary tree
 * @returns Root node of the reconstructed tree
 */
export function deserialize(data: string): TreeNode | null {
  // TODO: Implement your solution here
  throw new Error('Not implemented');
}
