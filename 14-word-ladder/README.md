# 14 - Word Ladder

**Difficulty:** Advanced
**Time:** 35-45 minutes
**Topics:** BFS, Graphs, Hash Sets

## Problem

A **transformation sequence** from word `beginWord` to word `endWord` using a dictionary `wordList` is a sequence of words `beginWord -> s1 -> s2 -> ... -> sk` such that:

- Every adjacent pair of words differs by a single letter.
- Every `si` for `1 <= i <= k` is in `wordList`. Note that `beginWord` does not need to be in `wordList`.
- `sk == endWord`

Given two words, `beginWord` and `endWord`, and a dictionary `wordList`, return the **number of words** in the **shortest transformation sequence** from `beginWord` to `endWord`, or `0` if no such sequence exists.

## Examples

```
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
Output: 5
Explanation: One shortest transformation sequence is "hit" -> "hot" -> "dot" -> "dog" -> "cog", which is 5 words long.

Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]
Output: 0
Explanation: The endWord "cog" is not in wordList, therefore there is no valid transformation sequence.
```

## Constraints

- `1 <= beginWord.length <= 10`
- `endWord.length == beginWord.length`
- `1 <= wordList.length <= 5000`
- `wordList[i].length == beginWord.length`
- `beginWord`, `endWord`, and `wordList[i]` consist of lowercase English letters
- `beginWord != endWord`
- All the words in `wordList` are **unique**

## Requirements

- [ ] Implement `ladderLength(beginWord: string, endWord: string, wordList: string[]): number`
- [ ] Return the length of the shortest transformation sequence
- [ ] Return 0 if no valid sequence exists
- [ ] Use BFS for shortest path

## Hints

<details>
<summary>Hint 1</summary>
Think of this as a graph problem. Each word is a node, and there's an edge between two words if they differ by exactly one letter.
</details>

<details>
<summary>Hint 2</summary>
Use BFS to find the shortest path. Start from beginWord and explore all words that differ by one letter.
</details>

<details>
<summary>Hint 3</summary>
To efficiently find neighbors: for each position, try all 26 letters and check if the resulting word is in wordList.
</details>

## Run Tests

```bash
npm test -- 14-word-ladder
```
