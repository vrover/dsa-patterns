/**
 * https://leetcode.com/problems/fruit-into-baskets/
 * @param {number[]} fruits
 * @return {number}
 */
var totalFruit = function (fruits) {
  let maxFruits = 0;
  const quantityMap = new Map();
  let start = 0;
  for (let i = 0; i < fruits.length; i++) {
    const incoming = fruits[i];
    quantityMap.set(incoming, (quantityMap.get(incoming) ?? 0) + 1);
    while (quantityMap.size > 2) {
      let q = quantityMap.get(fruits[start]);
      if (q == 1) {
        quantityMap.delete(fruits[start]);
      } else {
        quantityMap.set(fruits[start], q - 1);
      }
      start++;
    }
    maxFruits = Math.max(maxFruits, i - start + 1);
  }
  return maxFruits;
};
