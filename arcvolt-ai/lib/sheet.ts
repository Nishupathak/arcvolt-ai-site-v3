export type Item = { t: string; d?: string; u?: string };
export type SheetData = { id: string; title: string; concept: string; items: Item[] };
const L = (s: string) => `https://leetcode.com/problems/${s}/`;
export const sheets: SheetData[] = [
  { id: "patterns", title: "DSA patterns", concept: "Learn the pattern first, then solve problems that use it.", items: [
    { t: "Two pointers: Valid Palindrome", d: "Easy", u: L("valid-palindrome") },
    { t: "Two pointers: Container With Most Water", d: "Medium", u: L("container-with-most-water") },
    { t: "Sliding window: Best Time to Buy and Sell Stock", d: "Easy", u: L("best-time-to-buy-and-sell-stock") },
    { t: "Sliding window: Longest Substring Without Repeating Characters", d: "Medium", u: L("longest-substring-without-repeating-characters") },
    { t: "Hashing: Group Anagrams", d: "Medium", u: L("group-anagrams") },
    { t: "Binary search: Search in Rotated Sorted Array", d: "Medium", u: L("search-in-rotated-sorted-array") },
    { t: "Stack: Daily Temperatures", d: "Medium", u: L("daily-temperatures") },
    { t: "Linked list: Linked List Cycle", d: "Easy", u: L("linked-list-cycle") },
    { t: "Trees: Maximum Depth of Binary Tree", d: "Easy", u: L("maximum-depth-of-binary-tree") },
    { t: "Graphs: Number of Islands", d: "Medium", u: L("number-of-islands") },
    { t: "DP: House Robber", d: "Medium", u: L("house-robber") },
  ] },
  { id: "sql", title: "SQL for interviews", concept: "Practice joins, grouping and ranking until they feel automatic.", items: [
    { t: "Duplicate Emails", d: "Easy", u: L("duplicate-emails") },
    { t: "Customers Who Never Order", d: "Easy", u: L("customers-who-never-order") },
    { t: "Employees Earning More Than Their Managers", d: "Easy", u: L("employees-earning-more-than-their-managers") },
    { t: "Second Highest Salary", d: "Medium", u: L("second-highest-salary") },
    { t: "Department Highest Salary", d: "Medium", u: L("department-highest-salary") },
    { t: "Rank Scores", d: "Medium", u: L("rank-scores") },
  ] },
  { id: "core", title: "Core CS concepts", concept: "Answer each question out loud in 2 minutes, as if in an interview.", items: [
    { t: "OS: process vs thread" }, { t: "OS: what is a deadlock and how can it be avoided?" },
    { t: "DBMS: explain the ACID properties" }, { t: "DBMS: normalization from 1NF to 3NF" }, { t: "DBMS: how does an index speed up a query?" },
    { t: "Networks: what happens when you type a URL in the browser?" }, { t: "Networks: TCP vs UDP" },
    { t: "OOP: explain the 4 pillars with real examples" },
  ] },
  { id: "web", title: "Web and JavaScript", concept: "Explain each idea with a small code example.", items: [
    { t: "Closures" }, { t: "Event loop and the call stack" }, { t: "Promises vs async/await" },
    { t: "var, let and const" }, { t: "How does React decide to re-render?" }, { t: "REST vs GraphQL" },
  ] },
  { id: "design", title: "System design basics", concept: "Start with requirements, then draw the simplest design that works.", items: [
    { t: "Design a URL shortener" }, { t: "What is a load balancer and why use one?" }, { t: "Caching: where and when to cache" },
    { t: "SQL vs NoSQL: how to choose" }, { t: "How would you build a rate limiter?" },
  ] },
];
type Ch = { n: string; h: string; f: string };
export const channels: { cat: string; list: Ch[] }[] = [
  { cat: "DSA and interviews", list: [
    { n: "takeUforward", h: "takeUforward", f: "DSA explained step by step" },
    { n: "NeetCode", h: "NeetCode", f: "Interview problems explained in English" },
    { n: "Apna College", h: "ApnaCollegeOfficial", f: "Beginner-friendly C++ and DSA" },
    { n: "Abdul Bari", h: "abdul_bari", f: "Algorithm concepts in depth" } ] },
  { cat: "Core CS (OS, DBMS, networks)", list: [
    { n: "Gate Smashers", h: "GateSmashers", f: "DBMS, OS and networks" },
    { n: "Jenny's Lectures", h: "JennysLecturesCSIT", f: "Clear concept lectures" },
    { n: "Neso Academy", h: "nesoacademy", f: "Theory courses" } ] },
  { cat: "Web development", list: [
    { n: "CodeWithHarry", h: "CodeWithHarry", f: "Web and programming courses" },
    { n: "Traversy Media", h: "TraversyMedia", f: "Crash courses" },
    { n: "Akshay Saini", h: "akshaymarch7", f: "JavaScript concepts" },
    { n: "Fireship", h: "Fireship", f: "Quick tech overviews" } ] },
  { cat: "System design and backend", list: [
    { n: "ByteByteGo", h: "ByteByteGo", f: "System design diagrams" },
    { n: "Hussein Nasser", h: "hnasr", f: "Backend engineering deep dives" } ] },
  { cat: "AI and machine learning", list: [
    { n: "Andrej Karpathy", h: "AndrejKarpathy", f: "Neural networks from scratch" },
    { n: "StatQuest", h: "statquest", f: "ML and statistics, simply explained" },
    { n: "Krish Naik", h: "krishnaik06", f: "Data science and ML tutorials" } ] },
  { cat: "Full free courses", list: [{ n: "freeCodeCamp", h: "freecodecamp", f: "Long free courses on many topics" }] },
];