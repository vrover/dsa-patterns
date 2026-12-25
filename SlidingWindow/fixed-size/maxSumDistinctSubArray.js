/**
 * https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/description/
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumSubarraySum = function (nums, k) {
  let maxSum = 0;
  let windowSum = 0;
  const frequencyMap = new Map();
  for (let i = 0; i < nums.length; i++) {
    const incoming = nums[i];
    windowSum = windowSum + nums[i];
    frequencyMap.set(incoming, (frequencyMap.get(incoming) ?? 0) + 1);
    const outIdx = i - k;
    if (outIdx >= 0) {
      const outNum = nums[i - k];
      const outNumFrequency = frequencyMap.get(outNum) ?? 0;
      if (outNumFrequency === 1) {
        frequencyMap.delete(outNum);
      } else {
        frequencyMap.set(outNum, frequencyMap.get(outNum) - 1);
      }
      windowSum = windowSum - outNum;
    }
    if (frequencyMap.size === k) {
      maxSum = Math.max(maxSum, windowSum);
    }
  }
  return maxSum;
};
