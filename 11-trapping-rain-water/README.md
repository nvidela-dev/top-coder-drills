# 11 - Trapping Rain Water

**Difficulty:** Advanced
**Time:** 35-45 minutes
**Topics:** Arrays, Two Pointers, Dynamic Programming, Stack

## Problem

Given `n` non-negative integers representing an elevation map where the width of each bar is `1`, compute how much water it can trap after raining.

## Examples

```
Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6
Explanation: The elevation map (black) can trap 6 units of rain water (blue).

Visual:
       #
   #   ##
 # ## ####
##########
0102101321 21

Input: height = [4,2,0,3,2,5]
Output: 9
```

## Constraints

- `n == height.length`
- `1 <= n <= 2 * 10^4`
- `0 <= height[i] <= 10^5`

## Requirements

- [ ] Implement `trap(height: number[]): number`
- [ ] Return the total amount of water trapped
- [ ] Achieve O(n) time complexity with O(1) space (two-pointer approach)

## Hints

<details>
<summary>Hint 1</summary>
Water at any position is determined by: min(maxLeft, maxRight) - height[i]. Water can only be trapped if this value is positive.
</details>

<details>
<summary>Hint 2</summary>
You can precompute maxLeft and maxRight arrays in O(n) time and O(n) space.
</details>

<details>
<summary>Hint 3</summary>
For O(1) space: Use two pointers from both ends. Move the pointer pointing to the smaller height. Track running max from each side.
</details>

## Run Tests

```bash
npm test -- 11-trapping-rain-water
```
