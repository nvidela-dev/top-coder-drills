# TopCoder Interview Drills

Algorithm and data structure exercises commonly asked in technical interviews, organized by difficulty with comprehensive test suites.

## Getting Started

```bash
# Install dependencies
npm install

# Run all tests
npm test

# Run tests for a specific exercise
npm test -- 01-two-sum

# Run tests in watch mode
npm run test:watch
```

## Exercises by Difficulty

### Beginner (15-20 min each)

| # | Exercise | Topics | Key Concepts |
|---|----------|--------|--------------|
| 01 | [Two Sum](./01-two-sum) | Arrays, Hash Maps | Hash table lookup, complement finding |
| 02 | [Valid Parentheses](./02-valid-parentheses) | Stacks, Strings | Stack-based matching, bracket validation |
| 03 | [Merge Sorted Arrays](./03-merge-sorted-arrays) | Arrays, Two Pointers | In-place merging, backward iteration |
| 04 | [Best Time to Buy/Sell Stock](./04-best-time-to-buy-sell-stock) | Arrays, DP | Running minimum, max profit tracking |
| 05 | [Valid Palindrome](./05-valid-palindrome) | Strings, Two Pointers | Character filtering, case-insensitive compare |

### Intermediate (25-30 min each)

| # | Exercise | Topics | Key Concepts |
|---|----------|--------|--------------|
| 06 | [Three Sum](./06-three-sum) | Arrays, Two Pointers, Sorting | Sorted array technique, duplicate skipping |
| 07 | [Longest Substring No Repeat](./07-longest-substring-no-repeat) | Strings, Sliding Window, Hash Maps | Window expansion/contraction, character tracking |
| 08 | [Container With Most Water](./08-container-with-most-water) | Arrays, Two Pointers, Greedy | Two-pointer convergence, greedy selection |
| 09 | [Group Anagrams](./09-group-anagrams) | Strings, Hash Maps, Sorting | Canonical form hashing, character frequency |
| 10 | [Merge Intervals](./10-merge-intervals) | Arrays, Sorting, Intervals | Interval merging, overlap detection |

### Advanced (35-50 min each)

| # | Exercise | Topics | Key Concepts |
|---|----------|--------|--------------|
| 11 | [Trapping Rain Water](./11-trapping-rain-water) | Arrays, Two Pointers, DP | Left/right max tracking, water level calculation |
| 12 | [Minimum Window Substring](./12-minimum-window-substring) | Strings, Sliding Window, Hash Maps | Variable window, character count satisfaction |
| 13 | [LRU Cache](./13-lru-cache) | Hash Maps, Doubly Linked Lists, Design | O(1) operations, recency tracking |
| 14 | [Word Ladder](./14-word-ladder) | BFS, Graphs, Hash Sets | Graph traversal, word transformation |
| 15 | [Serialize/Deserialize Tree](./15-serialize-deserialize-tree) | Trees, DFS/BFS, Design | Tree traversal, encoding/decoding |

## How to Practice

1. **Read the README** in each exercise folder for problem description and hints
2. **Implement your solution** in `solution.ts`
3. **Run tests** to verify: `npm test -- <exercise-folder>`
4. **Time yourself** - each exercise has a suggested time limit
5. **Review hints** only if stuck (spoiler tags in READMEs)

## Exercise Structure

Each exercise folder contains:

```
NN-exercise-name/
  README.md       # Problem description, examples, hints
  solution.ts     # Your implementation (template provided)
  solution.test.ts # Comprehensive test suite
```

## Topics Covered

- **Data Structures**: Arrays, Strings, Hash Maps, Stacks, Linked Lists, Trees
- **Algorithms**: Two Pointers, Sliding Window, BFS/DFS, Dynamic Programming
- **Patterns**: Sorting, Greedy, Divide & Conquer, Graph Traversal
- **Design**: Cache Design, Serialization

## Tips for Interview Success

1. **Clarify requirements** - Ask about edge cases, constraints, expected complexity
2. **Think aloud** - Explain your approach before coding
3. **Start simple** - Get a working solution, then optimize
4. **Test your code** - Walk through examples, check edge cases
5. **Know your complexity** - Be ready to analyze time and space

## Contributing

Feel free to add more exercises or improve existing tests!
