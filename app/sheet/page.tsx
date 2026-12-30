"use client";

import { useEffect, useState } from "react";

const QUESTIONS: [number, string, string, string, string][] = [
  [1, "Contains Duplicate", "Arrays", "Easy", "https://leetcode.com/problems/contains-duplicate/"],
  [2, "Best Time to Buy and Sell Stock", "Arrays", "Easy", "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"],
  [3, "Product of Array Except Self", "Arrays", "Medium", "https://leetcode.com/problems/product-of-array-except-self/"],
  [4, "Maximum Subarray", "Arrays", "Medium", "https://leetcode.com/problems/maximum-subarray/"],
  [5, "Valid Anagram", "Strings", "Easy", "https://leetcode.com/problems/valid-anagram/"],
  [6, "First Unique Character in a String", "Strings", "Easy", "https://leetcode.com/problems/first-unique-character-in-a-string/"],
  [7, "Group Anagrams", "Strings", "Medium", "https://leetcode.com/problems/group-anagrams/"],
  [8, "Longest Palindromic Substring", "Strings", "Medium", "https://leetcode.com/problems/longest-palindromic-substring/"],
  [9, "Valid Palindrome", "Two Pointers", "Easy", "https://leetcode.com/problems/valid-palindrome/"],
  [10, "3Sum", "Two Pointers", "Medium", "https://leetcode.com/problems/3sum/"],
  [11, "Container With Most Water", "Two Pointers", "Medium", "https://leetcode.com/problems/container-with-most-water/"],
  [12, "Trapping Rain Water", "Two Pointers", "Hard", "https://leetcode.com/problems/trapping-rain-water/"],
  [13, "Longest Repeating Character Replacement", "Sliding Window", "Medium", "https://leetcode.com/problems/longest-repeating-character-replacement/"],
  [14, "Permutation in String", "Sliding Window", "Medium", "https://leetcode.com/problems/permutation-in-string/"],
  [15, "Minimum Window Substring", "Sliding Window", "Hard", "https://leetcode.com/problems/minimum-window-substring/"],
  [16, "Valid Parentheses", "Stack", "Easy", "https://leetcode.com/problems/valid-parentheses/"],
  [17, "Min Stack", "Stack", "Medium", "https://leetcode.com/problems/min-stack/"],
  [18, "Daily Temperatures", "Stack", "Medium", "https://leetcode.com/problems/daily-temperatures/"],
  [19, "Largest Rectangle in Histogram", "Stack", "Hard", "https://leetcode.com/problems/largest-rectangle-in-histogram/"],
  [20, "Implement Queue using Stacks", "Queue", "Easy", "https://leetcode.com/problems/implement-queue-using-stacks/"],
  [21, "Number of Recent Calls", "Queue", "Easy", "https://leetcode.com/problems/number-of-recent-calls/"],
  [22, "Sliding Window Maximum", "Queue", "Hard", "https://leetcode.com/problems/sliding-window-maximum/"],
  [23, "Binary Search", "Binary Search", "Easy", "https://leetcode.com/problems/binary-search/"],
  [24, "Search in Rotated Sorted Array", "Binary Search", "Medium", "https://leetcode.com/problems/search-in-rotated-sorted-array/"],
  [25, "Koko Eating Bananas", "Binary Search", "Medium", "https://leetcode.com/problems/koko-eating-bananas/"],
  [26, "Median of Two Sorted Arrays", "Binary Search", "Hard", "https://leetcode.com/problems/median-of-two-sorted-arrays/"],
  [27, "Maximum Depth of Binary Tree", "Trees", "Easy", "https://leetcode.com/problems/maximum-depth-of-binary-tree/"],
  [28, "Invert Binary Tree", "Trees", "Easy", "https://leetcode.com/problems/invert-binary-tree/"],
  [29, "Binary Tree Level Order Traversal", "Trees", "Medium", "https://leetcode.com/problems/binary-tree-level-order-traversal/"],
  [30, "Validate Binary Search Tree", "Trees", "Medium", "https://leetcode.com/problems/validate-binary-search-tree/"],
  [31, "Binary Tree Maximum Path Sum", "Trees", "Hard", "https://leetcode.com/problems/binary-tree-maximum-path-sum/"],
  [32, "Last Stone Weight", "Heap", "Easy", "https://leetcode.com/problems/last-stone-weight/"],
  [33, "Top K Frequent Elements", "Heap", "Medium", "https://leetcode.com/problems/top-k-frequent-elements/"],
  [34, "Find Median from Data Stream", "Heap", "Hard", "https://leetcode.com/problems/find-median-from-data-stream/"],
  [35, "Subsets", "Backtracking", "Medium", "https://leetcode.com/problems/subsets/"],
  [36, "Permutations", "Backtracking", "Medium", "https://leetcode.com/problems/permutations/"],
  [37, "Combination Sum", "Backtracking", "Medium", "https://leetcode.com/problems/combination-sum/"],
  [38, "N-Queens", "Backtracking", "Hard", "https://leetcode.com/problems/n-queens/"],
  [39, "Number of Islands", "Graphs", "Medium", "https://leetcode.com/problems/number-of-islands/"],
  [40, "Course Schedule", "Graphs", "Medium", "https://leetcode.com/problems/course-schedule/"],
  [41, "Rotting Oranges", "Graphs", "Medium", "https://leetcode.com/problems/rotting-oranges/"],
  [42, "Word Ladder", "Graphs", "Hard", "https://leetcode.com/problems/word-ladder/"],
  [43, "Climbing Stairs", "Dynamic Programming", "Easy", "https://leetcode.com/problems/climbing-stairs/"],
  [44, "House Robber", "Dynamic Programming", "Medium", "https://leetcode.com/problems/house-robber/"],
  [45, "Coin Change", "Dynamic Programming", "Medium", "https://leetcode.com/problems/coin-change/"],
  [46, "Edit Distance", "Dynamic Programming", "Hard", "https://leetcode.com/problems/edit-distance/"],
  [47, "Single Number", "Bit Manipulation", "Easy", "https://leetcode.com/problems/single-number/"],
  [48, "Number of 1 Bits", "Bit Manipulation", "Easy", "https://leetcode.com/problems/number-of-1-bits/"],
  [49, "Missing Number", "Bit Manipulation", "Easy", "https://leetcode.com/problems/missing-number/"],
  [50, "Sum of Two Integers", "Bit Manipulation", "Medium", "https://leetcode.com/problems/sum-of-two-integers/"],
];

type Progress = Record<number, "done" | "revise">;
const KEY = "prep-progress";
const TOPICS = [...new Set(QUESTIONS.map((q) => q[2]))];
const field = { padding: 8, font: "inherit", color: "inherit", background: "transparent", border: "1px solid gray", borderRadius: 6 };
const cell = { padding: "8px 6px", borderBottom: "1px solid #8884", textAlign: "left" as const };

export default function SheetPage() {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const [progress, setProgress] = useState<Progress>({});

  useEffect(() => {
    try {
      setProgress(JSON.parse(localStorage.getItem(KEY) || "{}") || {});
    } catch {
      // Storage is blocked or damaged: start empty.
    }
  }, []);

  function mark(n: number, status?: "done" | "revise") {
    const next = { ...progress };
    if (status) next[n] = status;
    else delete next[n];
    setProgress(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Progress then lasts only until the page is closed.
    }
  }

  const values = Object.values(progress);
  const done = values.filter((v) => v === "done").length;

  const shown = QUESTIONS.filter(
    ([, title, t, d]) =>
      title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!topic || t === topic) &&
      (!difficulty || d === difficulty),
  );

  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontSize: 24, marginBottom: 12 }}>DSA Sheet</h1>
      <p style={{ marginBottom: 12 }}>Done: {done} of {QUESTIONS.length} · To revise: {values.length - done}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
        <input style={field} placeholder="Search title" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select style={field} aria-label="Topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="">All topics</option>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select style={field} aria-label="Difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option value="">All levels</option>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
      </div>
      <p>{shown.length} of {QUESTIONS.length} questions</p>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>{["#", "Title", "Topic", "Level", "Progress"].map((h) => <th key={h} style={cell}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {shown.map(([n, title, t, d, url]) => (
              <tr key={n}>
                <td style={cell}>{n}</td>
                <td style={cell}>
                  <a href={url} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>{title}</a>
                </td>
                <td style={cell}>{t}</td>
                <td style={cell}>{d}</td>
                <td style={cell}>
                  {progress[n] ? (
                    <>
                      {progress[n] === "done" ? "✓ Done " : "↻ Revise "}
                      <button style={field} onClick={() => mark(n)}>Undo</button>
                    </>
                  ) : (
                    <span style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      <button style={field} onClick={() => mark(n, "done")}>Done</button>
                      <button style={field} onClick={() => mark(n, "revise")}>Revise later</button>
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
