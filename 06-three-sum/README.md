# 06 - Three Sum

**Difficulty:** Intermediate
**Time:** 25-30 minutes
**Topics:** Arrays, Two Pointers, Sorting

## Problem

Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`.

Notice that the solution set must not contain duplicate triplets.

## Examples

```
Input: nums = [-1,0,1,2,-1,-4]
Output: [[-1,-1,2],[-1,0,1]]
Explanation:
nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0
nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0
nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0
The distinct triplets are [-1,0,1] and [-1,-1,2].
Notice that the order of the output and the order of the triplets does not matter.

Input: nums = [0,1,1]
Output: []
Explanation: The only possible triplet does not sum up to 0.

Input: nums = [0,0,0]
Output: [[0,0,0]]
Explanation: The only possible triplet sums up to 0.
```

## Constraints

- `3 <= nums.length <= 3000`
- `-10^5 <= nums[i] <= 10^5`

## Requirements

- [ ] Implement `threeSum(nums: number[]): number[][]`
- [ ] Return all unique triplets that sum to zero
- [ ] No duplicate triplets in the result
- [ ] Achieve O(n^2) time complexity

## Hints

<details>
<summary>Hint 1</summary>
Sort the array first. This makes it easier to skip duplicates and use two-pointer technique.
</details>

<details>
<summary>Hint 2</summary>
Fix one element, then use two pointers to find pairs that sum to the negation of the fixed element.
</details>

<details>
<summary>Hint 3</summary>
Skip duplicate values to avoid duplicate triplets in the result.
</details>

## Run Tests

```bash
npm test -- 06-three-sum
```
