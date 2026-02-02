# 02 - Valid Parentheses

**Difficulty:** Beginner
**Time:** 15-20 minutes
**Topics:** Stacks, Strings

## Problem

Given a string `s` containing just the characters `'('`, `')'`, `'{'`, `'}'`, `'['` and `']'`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

## Examples

```
Input: s = "()"
Output: true

Input: s = "()[]{}"
Output: true

Input: s = "(]"
Output: false

Input: s = "([)]"
Output: false

Input: s = "{[]}"
Output: true
```

## Constraints

- `1 <= s.length <= 10^4`
- `s` consists of parentheses only `'()[]{}'`

## Requirements

- [ ] Implement `isValid(s: string): boolean`
- [ ] Return true if the brackets are properly matched and nested
- [ ] Use a stack-based approach

## Hints

<details>
<summary>Hint 1</summary>
Use a stack. When you see an opening bracket, push it. When you see a closing bracket, check if it matches the top of the stack.
</details>

<details>
<summary>Hint 2</summary>
At the end, the stack should be empty if all brackets were matched.
</details>

## Run Tests

```bash
npm test -- 02-valid-parentheses
```
