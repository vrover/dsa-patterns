/**
 * https://leetcode.com/problems/find-all-anagrams-in-a-string/description/
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */
var findAnagrams = function (s, p) {
  const output = [];
  const fm = new Map();
  const wfm = new Map();
  const k = p.length;
  for (let j = 0; j < p.length; j++) {
    fm.set(p[j], (fm.get(p[j]) ?? 0) + 1);
  }
  for (let i = 0; i < s.length; i++) {
    const incoming = s[i];
    wfm.set(incoming, (wfm.get(incoming) ?? 0) + 1);

    const outIdx = i - k;
    if (outIdx >= 0) {
      const outChar = s[outIdx];
      if (wfm.get(outChar) === 1) {
        wfm.delete(outChar);
      } else {
        wfm.set(outChar, wfm.get(outChar) - 1);
      }
    }

    if (wfm.size === fm.size) {
      let matchingFrequency = true;
      for (const [key, value] of fm) {
        if (!wfm.has(key) || wfm.get(key) !== value) {
          matchingFrequency = false;
          break;
        }
      }
      if (matchingFrequency) {
        output.push(i === k - 1 ? 0 : outIdx + 1);
      }
    }
  }
  return output;
};
