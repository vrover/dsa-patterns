/**
 * https://leetcode.com/problems/sliding-subarray-beauty/description/
 * @param {number[]} nums
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var getSubarrayBeauty = function (nums, k, x) {
  const output = [];
  const frequencyArr = new Array(101).fill(0);
  for (let i = 0; i < nums.length; i++) {
    incoming = nums[i];
    frequencyArr[incoming + 50]++;

    const outIdx = i - k;
    if (outIdx >= 0) {
      frequencyArr[nums[outIdx] + 50]--;
    }

    if (i >= k - 1) {
      let count = 0;
      for (let j = 0; j < frequencyArr.length; j++) {
        count = count + frequencyArr[j];
        if (count >= x) {
          output.push(Math.min(0, j - 50));
          break;
        }
      }
    }
  }
  return output;
};
