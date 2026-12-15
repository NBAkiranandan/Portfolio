---
title: Getting started with data structures and algorithms
status: published
excerpt: A study sequence for arrays, maps, queues and graphs, with a worked example of finding the first repeated value.
category: Data Structures and Algorithms
tags: [DSA, Java, Fundamentals]
---

A useful starting point for a data structure is the question it makes cheap to answer. Take a sequence of course codes. Which code appears a second time first?

## Start with an array

Walk through `[CS2, CS1, CS1, CS2]` from left to right. At each position, scan the earlier entries for the same code. At the third position the answer is CS1. CS2 appeared earlier, but its second occurrence comes later.

This approach needs very little extra storage. If every code is different, the final lookup checks all previous codes. Across the array that adds up to roughly half the square of its length.

## Trade memory for lookup time

The next question is whether a code has appeared before. A set records precisely that information. In Java, adding an existing value to a set returns false.

```java
static Optional<String> firstRepeat(List<String> codes) {
    Set<String> seen = new HashSet<>();
    for (String code : codes) {
        if (!seen.add(code)) {
            return Optional.of(code);
        }
    }
    return Optional.empty();
}
```

This example uses types from `java.util` and assumes non-null codes. With well-distributed hashes, the pass takes linear time on average. The set may store every distinct code. If the question changes to *where did this code first appear?*, keep a map from code to first index instead.

## Choose the next exercise

1. Try an empty input, two adjacent duplicates and an input with no duplicates. Write down the expected result before running the code.
2. Replace the set with a map and return both positions. Check that a third occurrence cannot overwrite the first index.
3. Move to a queue for requests waiting in arrival order. Then use a queue to visit neighboring nodes in a graph one level at a time.

For each exercise, describe what the structure remembers after one iteration. That statement gives you a way to check the next iteration and explain why the algorithm works.
