# 05 - Valid Palindrome

**Difficulty:** Beginner
**Time:** 15-20 minutes
**Topics:** Strings, Two Pointers

## Problem

A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

Given a string `s`, return `true` if it is a palindrome, or `false` otherwise.

## Examples

```
Input: s = "A man, a plan, a canal: Panama"
Output: true
Explanation: "amanaplanacanalpanama" is a palindrome.

Input: s = "race a car"
Output: false
Explanation: "raceacar" is not a palindrome.

Input: s = " "
Output: true
Explanation: After removing non-alphanumeric characters, s is an empty string "".
An empty string reads the same forward and backward.
```

## Constraints

- `1 <= s.length <= 2 * 10^5`
- `s` consists only of printable ASCII characters

## Requirements

- [ ] Implement `isPalindrome(s: string): boolean`
- [ ] Ignore non-alphanumeric characters
- [ ] Ignore case differences
- [ ] Use two-pointer technique for O(1) space

## Hints

<details>
<summary>Hint 1</summary>
Use two pointers starting from both ends and move them toward the center, skipping non-alphanumeric characters.
</details>

<details>
<summary>Hint 2</summary>
Compare characters in lowercase form. If they don't match, return false immediately.
</details>

## Run Tests

```bash
npm test -- 05-valid-palindrome
```
