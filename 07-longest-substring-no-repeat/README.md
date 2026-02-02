# 07 - Longest Substring Without Repeating Characters

**Difficulty:** Intermediate
**Time:** 25-30 minutes
**Topics:** Strings, Sliding Window, Hash Maps

## Problem

Given a string `s`, find the length of the **longest substring** without repeating characters.

## Examples

```
Input: s = "abcabcbb"
Output: 3
Explanation: The answer is "abc", with the length of 3.

Input: s = "bbbbb"
Output: 1
Explanation: The answer is "b", with the length of 1.

Input: s = "pwwkew"
Output: 3
Explanation: The answer is "wke", with the length of 3.
Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.
```

## Constraints

- `0 <= s.length <= 5 * 10^4`
- `s` consists of English letters, digits, symbols and spaces

## Requirements

- [ ] Implement `lengthOfLongestSubstring(s: string): number`
- [ ] Return the length of the longest substring without repeating characters
- [ ] Achieve O(n) time complexity using sliding window

## Hints

<details>
<summary>Hint 1</summary>
Use a sliding window approach with two pointers (left and right) defining the current window.
</details>

<details>
<summary>Hint 2</summary>
Use a Set or Map to track characters in the current window. When you find a duplicate, shrink the window from the left.
</details>

<details>
<summary>Hint 3</summary>
You can optimize by storing the last index of each character, allowing you to jump the left pointer directly.
</details>

## Run Tests

```bash
npm test -- 07-longest-substring-no-repeat
```
