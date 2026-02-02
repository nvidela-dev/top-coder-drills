# 01 - Two Sum

**Difficulty:** Beginner
**Time:** 15-20 minutes
**Topics:** Arrays, Hash Maps

## Problem

Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.

## Examples

```
Input: nums = [2, 7, 11, 15], target = 9
Output: [0, 1]
Explanation: nums[0] + nums[1] = 2 + 7 = 9

Input: nums = [3, 2, 4], target = 6
Output: [1, 2]

Input: nums = [3, 3], target = 6
Output: [0, 1]
```

## Constraints

- `2 <= nums.length <= 10^4`
- `-10^9 <= nums[i] <= 10^9`
- `-10^9 <= target <= 10^9`
- Only one valid answer exists

## Requirements

- [ ] Implement `twoSum(nums: number[], target: number): [number, number]`
- [ ] Return indices of the two numbers that sum to target
- [ ] Optimize for O(n) time complexity using a hash map

## Hints

<details>
<summary>Hint 1</summary>
A brute force solution would check every pair - O(n^2). Can you do better?
</details>

<details>
<summary>Hint 2</summary>
For each number, you need to find if (target - number) exists. What data structure gives O(1) lookup?
</details>

## Run Tests

```bash
npm test -- 01-two-sum
```
