/**
 * https://leetcode.com/problems/longest-substring-without-repeating-characters/
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
  let maxLen = 0;
  const lastSeen = new Map();
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    const incoming = s[i];

    // shrink until the duplicate is removed
    if (lastSeen.has(incoming)) {
      start = Math.max(start, lastSeen.get(incoming) + 1);
    }

    // expand the window
    lastSeen.set(incoming, i);

    maxLen = Math.max(maxLen, i - start + 1);
  }
  return maxLen;
};

console.log(lengthOfLongestSubstring("abcabcbb")); // Output: 3
