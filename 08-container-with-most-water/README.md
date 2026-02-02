# 08 - Container With Most Water

**Difficulty:** Intermediate
**Time:** 25-30 minutes
**Topics:** Arrays, Two Pointers, Greedy

## Problem

You are given an integer array `height` of length `n`. There are `n` vertical lines drawn such that the two endpoints of the `i`th line are `(i, 0)` and `(i, height[i])`.

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the maximum amount of water a container can store.

**Note:** You may not slant the container.

## Examples

```
Input: height = [1,8,6,2,5,4,8,3,7]
Output: 49
Explanation: The vertical lines are drawn at indices 1 and 8 (0-indexed).
The max water is between lines at index 1 (height 8) and index 8 (height 7).
Area = min(8, 7) * (8 - 1) = 7 * 7 = 49

Input: height = [1,1]
Output: 1
```

## Constraints

- `n == height.length`
- `2 <= n <= 10^5`
- `0 <= height[i] <= 10^4`

## Requirements

- [ ] Implement `maxArea(height: number[]): number`
- [ ] Return the maximum water that can be contained
- [ ] Achieve O(n) time complexity using two pointers

## Hints

<details>
<summary>Hint 1</summary>
Start with the widest container (pointers at both ends). The area is limited by the shorter line.
</details>

<details>
<summary>Hint 2</summary>
Moving the pointer at the shorter line might find a taller line and potentially larger area. Moving the taller one can only decrease or maintain the area.
</details>

## Run Tests

```bash
npm test -- 08-container-with-most-water
```
