# 09 - Group Anagrams

**Difficulty:** Intermediate
**Time:** 25-30 minutes
**Topics:** Strings, Hash Maps, Sorting

## Problem

Given an array of strings `strs`, group the **anagrams** together. You can return the answer in **any order**.

An **Anagram** is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.

## Examples

```
Input: strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

Input: strs = [""]
Output: [[""]]

Input: strs = ["a"]
Output: [["a"]]
```

## Constraints

- `1 <= strs.length <= 10^4`
- `0 <= strs[i].length <= 100`
- `strs[i]` consists of lowercase English letters

## Requirements

- [ ] Implement `groupAnagrams(strs: string[]): string[][]`
- [ ] Group all anagrams together
- [ ] Return groups in any order
- [ ] Use efficient hashing strategy

## Hints

<details>
<summary>Hint 1</summary>
Two strings are anagrams if they have the same characters with the same frequencies.
</details>

<details>
<summary>Hint 2</summary>
You can create a canonical form for each string (e.g., sorted characters) and use it as a hash key.
</details>

<details>
<summary>Hint 3</summary>
Alternative: Use a character count array as a key. For lowercase letters, count occurrences and create a key like "1#0#0#...#2" representing character frequencies.
</details>

## Run Tests

```bash
npm test -- 09-group-anagrams
```
