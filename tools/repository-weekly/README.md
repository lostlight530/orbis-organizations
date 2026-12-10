# 开源仓库周报

给没空逐条翻 Issue 和 PR 的维护者，先看这周有什么变化，再看下一步最值得做什么，需要核对时，统计和判断都能顺着链接回到公开记录

从根目录的 [周报样例](../../WEEKLY.md) 开始，样例是一次本地实跑，不是 GitHub Actions 的远端回执

## 怎么跑

进入 `tools/repository-weekly`，使用 Node 24，运行 `npm ci --ignore-scripts`、`npm test`、`npm run report`

默认取北京时间最近一个已经结束的周一到周一，用 `REPOSITORIES` 指定一个或两个公开仓库，以逗号分隔；用 `WEEK_END` 指定周一截点，例如 `2026-12-07`，结束时间不计入统计

GitHub Actions 配置了北京时间每周一 09:17（01:17 UTC），也可以手动触发

把这次运行的产物下载后，从根目录打开 `WEEKLY.md`

运行不回写仓库，不发布网页，也不会替维护者发评论、指派或关闭任务

## 数字怎么核对

AVA 读取公开仓库，SQL 统计新开、合并和记录关闭，再用 GitHub REST 逐项核对编号与事件时间；两条读取路径都来自 GitHub，缺数据时不报完整周，当前开放队列也不当作历史周末的队列

周报里带来源的跟进建议是编辑判断，不是维护者已经作出的决定，换仓或换周期时不会带走旧点评，人工编辑和自动统计分开，参照 [Orbis Track A 周报模板](https://github.com/lostlight530/orbis-organizations/blob/e2b572e3f8efe09075cd962a23abb152923e5c7b/templates/software-ecosystem/repository-weekly-report.zh-CN.md)

## 复用边界

换一个或两个公开 GitHub 仓库，只改仓库参数，不改查询

默认沿用北京时间周一到周一的统计口径；开放队列是读取时的快照，不能拿来还原历史周末

范围只含当前可读的 Issue 和 PR，不承诺覆盖私有仓、全部历史状态变化或组织内部活动

换仓或换周不会复用旧点评；没有当期可核验材料时，只给数据和已知缺口

## AI 使用策略

项目架构、范围和交付要求由维护者确定，AI 用于实现工具、补充测试和核对样例

运行时不调用模型：AVA 按固定 SQL 统计，核对脚本另读 GitHub REST 的编号和事件时间

周报中的建议与统计分开，逐条回链公开来源；独立复现和正式验收不由 AI 自行认定
