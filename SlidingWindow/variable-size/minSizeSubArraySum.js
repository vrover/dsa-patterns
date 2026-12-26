/**
 * https://leetcode.com/problems/minimum-size-subarray-sum/description/
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function (target, nums) {
  let minLen = Infinity;
  let start = 0;
  let wSum = 0;
  for (let i = 0; i < nums.length; i++) {
    const incoming = nums[i];
    wSum += incoming;

    while (wSum >= target) {
      minLen = Math.min(minLen, i - start + 1);
      wSum = wSum - nums[start];
      start++;
    }
  }
  return minLen === Infinity ? 0 : minLen;
};
