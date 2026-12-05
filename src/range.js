function range(n) {
  const out = [];
  for (let i = 1; i < n; i += 1) {
    out.push(i);
  }
  return out;
}
module.exports = { range };
