/**
 * https://leetcode.com/problems/longest-substring-without-repeating-characters/
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
  let maxLen = 0;
  const set = new Set();
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    const incoming = s[i];

    // shrink until the duplicate is removed
    while (set.has(incoming)) {
      set.delete(s[start]);
      start++;
    }

    // expand the window
    set.add(incoming);

    maxLen = Math.max(maxLen, set.size);
  }
  return maxLen;
};

console.log(lengthOfLongestSubstring("abcabcbb")); // Output: 3
