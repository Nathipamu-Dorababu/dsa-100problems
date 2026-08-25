/* ============================================================
   BackendLog — links.js
   Maps each roadmap problem name to its LeetCode URL.
   Loaded before app.js. Used only to PRE-FILL the "Problem link"
   field the first time — you can always overwrite any of these
   in the UI, and your edits are what gets saved.
   ============================================================ */

const LEETCODE_LINKS = {
  // Phase 1 — Arrays & Hashing
  "Two Sum": "https://leetcode.com/problems/two-sum/",
  "Contains Duplicate": "https://leetcode.com/problems/contains-duplicate/",
  "Valid Anagram": "https://leetcode.com/problems/valid-anagram/",
  "Group Anagrams": "https://leetcode.com/problems/group-anagrams/",
  "Majority Element": "https://leetcode.com/problems/majority-element/",
  "Best Time to Buy and Sell Stock": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
  "Product of Array Except Self": "https://leetcode.com/problems/product-of-array-except-self/",
  "Maximum Subarray": "https://leetcode.com/problems/maximum-subarray/",
  "Longest Consecutive Sequence": "https://leetcode.com/problems/longest-consecutive-sequence/",
  "Top K Frequent Elements": "https://leetcode.com/problems/top-k-frequent-elements/",

  // Phase 2 — Two Pointers
  "Valid Palindrome": "https://leetcode.com/problems/valid-palindrome/",
  "Two Sum II": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
  "3Sum": "https://leetcode.com/problems/3sum/",
  "Container With Most Water": "https://leetcode.com/problems/container-with-most-water/",
  "Trapping Rain Water": "https://leetcode.com/problems/trapping-rain-water/",

  // Phase 3 — Sliding Window
  "Longest Substring Without Repeating Characters": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
  "Longest Repeating Character Replacement": "https://leetcode.com/problems/longest-repeating-character-replacement/",
  "Permutation in String": "https://leetcode.com/problems/permutation-in-string/",
  "Minimum Window Substring": "https://leetcode.com/problems/minimum-window-substring/",

  // Phase 4 — Stack
  "Valid Parentheses": "https://leetcode.com/problems/valid-parentheses/",
  "Min Stack": "https://leetcode.com/problems/min-stack/",
  "Evaluate Reverse Polish Notation": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
  "Daily Temperatures": "https://leetcode.com/problems/daily-temperatures/",
  "Largest Rectangle in Histogram": "https://leetcode.com/problems/largest-rectangle-in-histogram/",

  // Phase 5 — Binary Search
  "Binary Search": "https://leetcode.com/problems/binary-search/",
  "Search Insert Position": "https://leetcode.com/problems/search-insert-position/",
  "Search a 2D Matrix": "https://leetcode.com/problems/search-a-2d-matrix/",
  "Find Minimum in Rotated Sorted Array": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
  "Search in Rotated Sorted Array": "https://leetcode.com/problems/search-in-rotated-sorted-array/",

  // Phase 6 — Linked List
  "Reverse Linked List": "https://leetcode.com/problems/reverse-linked-list/",
  "Merge Two Sorted Lists": "https://leetcode.com/problems/merge-two-sorted-lists/",
  "Linked List Cycle": "https://leetcode.com/problems/linked-list-cycle/",
  "Remove Nth Node From End of List": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
  "Reorder List": "https://leetcode.com/problems/reorder-list/",
  "Copy List with Random Pointer": "https://leetcode.com/problems/copy-list-with-random-pointer/",
  "Add Two Numbers": "https://leetcode.com/problems/add-two-numbers/",

  // Phase 7 — Trees
  "Maximum Depth of Binary Tree": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
  "Invert Binary Tree": "https://leetcode.com/problems/invert-binary-tree/",
  "Same Tree": "https://leetcode.com/problems/same-tree/",
  "Binary Tree Level Order Traversal": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
  "Validate Binary Search Tree": "https://leetcode.com/problems/validate-binary-search-tree/",
  "Kth Smallest Element in a BST": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
  "Binary Tree Right Side View": "https://leetcode.com/problems/binary-tree-right-side-view/",
  "Lowest Common Ancestor of a Binary Tree": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
  "Serialize and Deserialize Binary Tree": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",

  // Phase 8 — Heap / Priority Queue
  "Kth Largest Element in an Array": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
  "K Closest Points to Origin": "https://leetcode.com/problems/k-closest-points-to-origin/",
  "Find Median from Data Stream": "https://leetcode.com/problems/find-median-from-data-stream/",

  // Phase 9 — Graphs
  "Number of Islands": "https://leetcode.com/problems/number-of-islands/",
  "Clone Graph": "https://leetcode.com/problems/clone-graph/",
  "Max Area of Island": "https://leetcode.com/problems/max-area-of-island/",
  "Rotting Oranges": "https://leetcode.com/problems/rotting-oranges/",
  "Course Schedule": "https://leetcode.com/problems/course-schedule/",
  "Pacific Atlantic Water Flow": "https://leetcode.com/problems/pacific-atlantic-water-flow/",
  // Note: these two are LeetCode premium/locked problems — link still opens the page.
  "Graph Valid Tree": "https://leetcode.com/problems/graph-valid-tree/",
  "Number of Connected Components in an Undirected Graph": "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",

  // Phase 10 — Backtracking
  "Subsets": "https://leetcode.com/problems/subsets/",
  "Combination Sum": "https://leetcode.com/problems/combination-sum/",
  "Permutations": "https://leetcode.com/problems/permutations/",
  "Letter Combinations of a Phone Number": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
  "Word Search": "https://leetcode.com/problems/word-search/",
};
