# 13 - LRU Cache

**Difficulty:** Advanced
**Time:** 35-45 minutes
**Topics:** Hash Maps, Doubly Linked Lists, Design

## Problem

Design a data structure that follows the constraints of a **Least Recently Used (LRU) cache**.

Implement the `LRUCache` class:

- `LRUCache(capacity: number)` Initialize the LRU cache with **positive** size `capacity`.
- `get(key: number): number` Return the value of the `key` if it exists, otherwise return `-1`.
- `put(key: number, value: number): void` Update the value of the `key` if it exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the `capacity` from this operation, **evict** the least recently used key.

The functions `get` and `put` must each run in **O(1)** average time complexity.

## Examples

```
Input:
["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]
[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]

Output:
[null, null, null, 1, null, -1, null, -1, 3, 4]

Explanation:
LRUCache lRUCache = new LRUCache(2);
lRUCache.put(1, 1); // cache is {1=1}
lRUCache.put(2, 2); // cache is {1=1, 2=2}
lRUCache.get(1);    // return 1, cache is {2=2, 1=1}
lRUCache.put(3, 3); // evicts key 2, cache is {1=1, 3=3}
lRUCache.get(2);    // returns -1 (not found)
lRUCache.put(4, 4); // evicts key 1, cache is {3=3, 4=4}
lRUCache.get(1);    // return -1 (not found)
lRUCache.get(3);    // return 3, cache is {4=4, 3=3}
lRUCache.get(4);    // return 4, cache is {3=3, 4=4}
```

## Constraints

- `1 <= capacity <= 3000`
- `0 <= key <= 10^4`
- `0 <= value <= 10^5`
- At most `2 * 10^5` calls will be made to `get` and `put`

## Requirements

- [ ] Implement `LRUCache` class with constructor, get, and put methods
- [ ] Both get and put operations must be O(1) time complexity
- [ ] Evict least recently used item when capacity is exceeded
- [ ] get() marks the key as recently used

## Hints

<details>
<summary>Hint 1</summary>
Use a hash map for O(1) key lookups. Use a doubly linked list to track recency order.
</details>

<details>
<summary>Hint 2</summary>
The head of the list is the most recently used, the tail is the least recently used. On access, move the node to the head.
</details>

<details>
<summary>Hint 3</summary>
Use dummy head and tail nodes to simplify edge cases when adding/removing nodes.
</details>

## Run Tests

```bash
npm test -- 13-lru-cache
```
