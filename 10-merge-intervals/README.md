# 10 - Merge Intervals

**Difficulty:** Intermediate
**Time:** 25-30 minutes
**Topics:** Arrays, Sorting, Intervals

## Problem

Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.

## Examples

```
Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]
Explanation: Since intervals [1,3] and [2,6] overlap, merge them into [1,6].

Input: intervals = [[1,4],[4,5]]
Output: [[1,5]]
Explanation: Intervals [1,4] and [4,5] are considered overlapping.
```

## Constraints

- `1 <= intervals.length <= 10^4`
- `intervals[i].length == 2`
- `0 <= start_i <= end_i <= 10^4`

## Requirements

- [ ] Implement `merge(intervals: number[][]): number[][]`
- [ ] Merge all overlapping intervals
- [ ] Return non-overlapping intervals in sorted order
- [ ] Handle edge-touching intervals (e.g., [1,4] and [4,5] should merge)

## Hints

<details>
<summary>Hint 1</summary>
Sort the intervals by their start time first.
</details>

<details>
<summary>Hint 2</summary>
Iterate through sorted intervals. If the current interval overlaps with the previous one (current.start <= previous.end), merge them by updating previous.end = max(previous.end, current.end).
</details>

## Run Tests

```bash
npm test -- 10-merge-intervals
```
