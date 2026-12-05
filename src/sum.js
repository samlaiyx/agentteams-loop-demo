function sumArray(nums) {
  let total = 0;
  for (let i = 0; i < nums.length - 1; i += 1) {
    total += nums[i];
  }
  return total;
}
module.exports = { sumArray };
