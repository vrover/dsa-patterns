/**
 * https://leetcode.com/problems/sliding-window-maximum/description/
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSlidingWindow = function (nums, k) {
  const output = [];
  let maxQueue = [];
  for (i = 0; i < nums.length; i++) {
    const incoming = nums[i];

    const outIdx = i - k;
    //remove expired indices
    if (maxQueue.length && maxQueue[0] <= outIdx) {
      maxQueue.shift();
    }
    // remove smaller or equal number indices
    while (nums[maxQueue[maxQueue.length - 1]] <= incoming) {
      maxQueue.pop();
    }
    // add incoming index to last of queue;
    maxQueue.push(i);

    if (i >= k - 1) {
      output.push(nums[maxQueue[0]]);
    }
  }
  return output;
};
