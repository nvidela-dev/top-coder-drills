# 03 - Merge Sorted Arrays

**Difficulty:** Beginner
**Time:** 15-20 minutes
**Topics:** Arrays, Two Pointers

## Problem

You are given two integer arrays `nums1` and `nums2`, sorted in non-decreasing order.

Merge `nums2` into `nums1` as one sorted array. The final sorted array should not be returned by the function, but instead be stored inside `nums1`.

To accommodate this, `nums1` has a length of `m + n`, where the first `m` elements denote the elements that should be merged, and the last `n` elements are set to `0` and should be ignored. `nums2` has a length of `n`.

## Examples

```
Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
Output: [1,2,2,3,5,6]
Explanation: We merge [1,2,3] and [2,5,6] -> [1,2,2,3,5,6]

Input: nums1 = [1], m = 1, nums2 = [], n = 0
Output: [1]
Explanation: We merge [1] and [] -> [1]

Input: nums1 = [0], m = 0, nums2 = [1], n = 1
Output: [1]
Explanation: We merge [] and [1] -> [1]
```

## Constraints

- `nums1.length == m + n`
- `nums2.length == n`
- `0 <= m, n <= 200`
- `1 <= m + n <= 200`
- `-10^9 <= nums1[i], nums2[j] <= 10^9`

## Requirements

- [ ] Implement `merge(nums1: number[], m: number, nums2: number[], n: number): void`
- [ ] Modify `nums1` in-place
- [ ] Achieve O(m + n) time complexity

## Hints

<details>
<summary>Hint 1</summary>
Start from the end of nums1 and fill backwards. This way you won't overwrite elements you still need.
</details>

<details>
<summary>Hint 2</summary>
Use three pointers: one for the end of nums1's actual elements (m-1), one for the end of nums2 (n-1), and one for the position to fill (m+n-1).
</details>

## Run Tests

```bash
npm test -- 03-merge-sorted-arrays
```
