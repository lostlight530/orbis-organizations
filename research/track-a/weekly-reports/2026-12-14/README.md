# W51 — Bounded public comparison | 公开记录对账

**Observation route / 观测路线：A2 — Cross-repository Observation | 仓外仓库观测**（2026-12-26 navigation classification / 仅补充分类入口，原统计窗口与归档证据保持原样）

**Initial cut / 初次截点状态：两路公开数据已人工对账；原生定时回执未观测到（NOT OBSERVED）**

**Later readback / 后续状态：原生定时 Run 已核实成功，原始 ZIP 已核验；见[12 月 22 日后续回读](#dated-follow-up--2026-12-22-asiashanghai--后续回读)**

北京时间窗口：2026-12-14 00:00 至 2026-12-21 00:00（不含结束），即 UTC `[2026-12-13T16:00:00Z, 2026-12-20T16:00:00Z)`；实际采集在 `2026-12-21T04:01:08.608Z` 至 `04:01:20.972Z`，两路并非原子快照

| Repository | 新开 PR | 合并 PR | 未合并而关闭 | 新开 / 关闭 Issue | 读时开放 PR / Issue / 未指派 Issue | 结果 |
|---|---:|---:|---:|---:|---:|---|
| lostlight530/assets-knowwhere | 27 | 27 | 0 | 0 / 0 | 0 / 0 / 0 | `OPEN_TIME_DIFFERENCE` |
| inclusionAI/ling-cookbook | 12 | 2 | 3 | 0 / 0 | 17 / 1 / 0 | `MATCH` |

Assets Knowhere [PR #94](https://github.com/lostlight530/assets-knowwhere/pull/94) 的创建时刻，[Issues 投影](https://api.github.com/repos/lostlight530/assets-knowwhere/issues/94)为 `2026-12-17T06:33:49Z`，[Pulls](https://api.github.com/repos/lostlight530/assets-knowwhere/pulls/94) 为 `2026-12-17T06:33:48Z`；同编号、同窗口、相差 1 秒，是唯一不同的周内时间字段；27 个新开编号与 27 个合并编号一致，保留周计数，不断言秒级精确时间或平台根因

### Method and limits | 方法与边界

使用公开 GitHub `/issues` 与 `/pulls` 的 `state=all&per_page=30` 列表，逐页读至短页，跨页编号不重复；Assets Knowhere 两个列表各 109 行；Ling Cookbook 分别 40 行和 39 行，额外一条为独立 Issue；用 SQLite 执行 [固定周报 SQL](https://github.com/lostlight530/orbis-organizations/blob/40f2f3c5696d22dd2f03853fb24286e8200f8730/tools/repository-weekly/src/weekly.sql)，将 Issues 端 PR 与独立 Issue 分离；Pulls 端使用[同版 JS reference 与 compare](https://github.com/lostlight530/orbis-organizations/blob/40f2f3c5696d22dd2f03853fb24286e8200f8730/tools/repository-weekly/src/report.mjs)复算；可复核输入为[有界比较元组](comparison.json)，不是原始响应字节、AVA 产物或 GitHub Actions ZIP；两路同属 GitHub，不是独立数据提供方；当前开放队列不是历史周末快照，不从公开活动量推断采用或团队绩效

[原生 Actions](https://github.com/lostlight530/orbis-organizations/actions/workflows/weekly.yml)在本次核对时仅列 12 月 10 日手动运行；仓库级 `event=schedule` 查询返回 0 条可见结果；未取得 12 月 21 日计划时点对应的 run、attempt 或产物，不据此判定原生定时成功、失败或未执行；本记录是独立的有界公开记录对账，不替代原生周报归档

## Dated follow-up · 2026-12-22 Asia/Shanghai | 后续回读

The earlier NOT OBSERVED status above remains a statement about the earlier read, not the final outcome. [Scheduled run 50750062676](https://github.com/lostlight530/orbis-organizations/actions/runs/50750062676), attempt 1, ran at generator commit `3ed670281e99bc05d6cfe7d6c2ca83b2ac08e952`. [Report job 156604712806](https://github.com/lostlight530/orbis-organizations/actions/runs/50750062676/job/156604712806) completed successfully, including tests, report generation and artifact upload

后续取得 [artifact 17415926759](https://github.com/lostlight530/orbis-organizations/actions/runs/50750062676/artifacts/17415926759)，9,899 字节，实取 ZIP 的 SHA-256 为 `17e0fa6222f460775ce322e137200804629591da495a8510ec74df9712217a93`，压缩包完整性检查通过；GitHub 标记的到期日为 2027-01-04 UTC，此链接不是永久归档

包内 `status.json` 与 `WEEKLY.md` 的统计窗口及以上两仓计数相符；Assets 为 `OPEN_TIME_DIFFERENCE`，`audit.json` 对应新开 PR #94；Ling 为 `MATCH`；开放队列分别读取于 07:18:38.632Z 和 07:18:42.015Z，仍不是周末历史状态；这里核验的是已取得的原生回执和产物，不是重跑采集、独立提供方复现或科研接受
