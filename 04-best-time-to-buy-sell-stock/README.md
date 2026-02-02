# 04 - Best Time to Buy and Sell Stock

**Difficulty:** Beginner
**Time:** 15-20 minutes
**Topics:** Arrays, Dynamic Programming, Sliding Window

## Problem

You are given an array `prices` where `prices[i]` is the price of a given stock on the `i`th day.

You want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return `0`.

## Examples

```
Input: prices = [7,1,5,3,6,4]
Output: 5
Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.

Input: prices = [7,6,4,3,1]
Output: 0
Explanation: In this case, no transactions are done and the max profit = 0.
```

## Constraints

- `1 <= prices.length <= 10^5`
- `0 <= prices[i] <= 10^4`

## Requirements

- [ ] Implement `maxProfit(prices: number[]): number`
- [ ] Return maximum profit possible from one buy/sell transaction
- [ ] Return 0 if no profit is possible
- [ ] Achieve O(n) time complexity

## Hints

<details>
<summary>Hint 1</summary>
Track the minimum price seen so far as you iterate through the array.
</details>

<details>
<summary>Hint 2</summary>
At each position, calculate potential profit if selling at current price (current - minimum so far). Track the maximum of all these profits.
</details>

## Run Tests

```bash
npm test -- 04-best-time-to-buy-sell-stock
```
