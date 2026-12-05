# agentteams-loop-demo

用于验证 AgentTeams 闭环能力的最小仓库：自提 issue → 修复 → PR → 合并 → 发版 → 验证。

## 已知缺陷

`src/sum.js` 的 `sumArray` 少遍历最后一个元素，`npm test` 会失败（issue #1）。

## 验证

```bash
npm test
npm run release
```
