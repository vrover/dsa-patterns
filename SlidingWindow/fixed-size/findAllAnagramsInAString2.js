/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */
var findAnagrams = function (s, p) {
  const output = [];
  // difference = requiredFrequency - windowFrequency;
  // difference is 0 when the windowFrequency matches the requiredFrequency
  // incoming; -1
  // outChar; +1
  const fm = new Map();
  const k = p.length;

  const updateFrequency = (map, char, delta) => {
    const count = (map.get(char) ?? 0) + delta;
    if (count === 0) {
      map.delete(char);
    } else {
      map.set(char, count);
    }
  };

  for (let i = 0; i < p.length; i++) {
    updateFrequency(fm, p[i], 1);
  }

  for (let i = 0; i < s.length; i++) {
    const incoming = s[i];
    updateFrequency(fm, incoming, -1);

    const outIdx = i - k;
    if (outIdx >= 0) {
      const outChar = s[outIdx];
      updateFrequency(fm, outChar, 1);
    }

    if (fm.size === 0) {
      output.push(outIdx + 1);
    }
  }
  return output;
};
