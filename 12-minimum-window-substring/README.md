# 12 - Minimum Window Substring

**Difficulty:** Advanced
**Time:** 35-45 minutes
**Topics:** Strings, Sliding Window, Hash Maps

## Problem

Given two strings `s` and `t` of lengths `m` and `n` respectively, return the **minimum window substring** of `s` such that every character in `t` (including duplicates) is included in the window. If there is no such substring, return the empty string `""`.

The testcases will be generated such that the answer is **unique**.

## Examples

```
Input: s = "ADOBECODEBANC", t = "ABC"
Output: "BANC"
Explanation: The minimum window substring "BANC" includes 'A', 'B', and 'C' from string t.

Input: s = "a", t = "a"
Output: "a"
Explanation: The entire string s is the minimum window.

Input: s = "a", t = "aa"
Output: ""
Explanation: Both 'a's from t must be included in the window.
Since the largest window of s only has one 'a', return empty string.
```

## Constraints

- `m == s.length`
- `n == t.length`
- `1 <= m, n <= 10^5`
- `s` and `t` consist of uppercase and lowercase English letters

## Requirements

- [ ] Implement `minWindow(s: string, t: string): string`
- [ ] Return the minimum window substring containing all characters of t
- [ ] Return empty string if no valid window exists
- [ ] Achieve O(m + n) time complexity

## Hints

<details>
<summary>Hint 1</summary>
Use a sliding window with two pointers. Expand the right pointer to include characters, contract the left pointer to minimize the window.
</details>

<details>
<summary>Hint 2</summary>
Use a hash map to track required characters and their counts. Track how many unique characters have been satisfied.
</details>

<details>
<summary>Hint 3</summary>
When all required characters are satisfied, try to shrink from the left while still maintaining validity.
</details>

## Run Tests

```bash
npm test -- 12-minimum-window-substring
```
