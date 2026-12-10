# 开源仓库周报｜样例

北京时间 2026-11-30 00:00 至 2026-12-07 00:00（不含）

## lostlight530/assets-knowwhere｜仓库周报

仓库在本周中途建立（2026-11-30T14:34:04Z）；以下只数建仓后出现的事件，不和已有完整周直接比

这周既修了程序行为，也改善了读者入口，两类变化都合进了代码库，但不是同一种交付

### 本周值得看

- **修的是运行时行为**：[来源 #5](https://github.com/lostlight530/assets-knowwhere/pull/5) · 固定本地数据库路径，避免切换工作目录后读到同名的另一份库；PR 同时改了运行时代码和测试；只有重新观察到路径回归，才重开这一项

- **读者可以从独立入口找到实践**：[来源 #42](https://github.com/lostlight530/assets-knowwhere/blob/9a0e43edfdc994f4eb0f2ac24d2a95a447e8627a/HUMAN.md) · 在 #42 合并版本，已回读 HUMAN.md 到 GEO 实践索引、产品身份卡再返回入口，确认的是源码导航，不是发布站或读者采用；下一期只核对实际发布面是否保留同一条路径

### 建议先做这一件

**用一条真实阅读路径验收，不重审 42 个 PR**：[原帖 #42](https://github.com/lostlight530/assets-knowwhere/pull/42) · 对照发布版本，从入口打开 GEO 实践并返回；若发布面没有该入口，记录和源码版本的区别，不把它写成内容回归

### 数字与来源

PR：新开 42，合并 42，未合并而记录关闭 0；Issue：新开 0，记录关闭 0

读取于 2026-12-10T10:26:18.215Z 附近：开放 PR 0，开放 Issue 0（未指派 0）这是读取时快照，不是周末历史状态

本地对账：AVA 与 GitHub REST 的事件编号、时间和当前队列一致 · [PR 来源](https://api.github.com/repos/lostlight530/assets-knowwhere/pulls?state=all&per_page=100) · [Issue 来源](https://api.github.com/repos/lostlight530/assets-knowwhere/issues?state=all&per_page=100)

这里统计公开 Issue 和 PR；记录关闭不代表全部关闭或重开事件，不据此推断发布、采用或个人绩效

## inclusionAI/ling-cookbook｜仓库周报

本周没有新提案合入，但本周确实有三个旧提案结束了，它们不是一个问题，下一步也不同

### 本周值得看

- **补实验，再谈合入**：[来源 #14](https://github.com/inclusionAI/ling-cookbook/pull/14#issuecomment-7215533345) · 公开反馈指出缺实际微调、对照和权重；这条反馈早于本周，本周发生的是关闭；如果重新提交，再核对是否提供固定版本、基座对照和权重，不用按老进度催审

- **重做验证，不只修输出格式**：[来源 #18](https://github.com/inclusionAI/ling-cookbook/pull/18#issuecomment-7215872269) · 公开反馈指出，格式虽合规，未见样本上仍出现重复表达；作者本周关掉旧提案；只有新样本上的任务表现有实证改善，才调整判断

- **没有必要追这项独立改动**：[来源 #19](https://github.com/inclusionAI/ling-cookbook/pull/19#issuecomment-7307372824) · 提交者本周同意不把非核心边界校验作为单独改动合入；不放进跟进队列；只有核心评测受影响的新证据出现，才重新看

### 建议先做这一件

**先复算一次已有预测，不急着再训练**：[原帖 #26](https://github.com/inclusionAI/ling-cookbook/pull/26) · 固定测试集、预测文件和评分脚本，复算联合正确数；本周只确认提案进入，成绩仍是提交者报告

### 数字与来源

PR：新开 4，合并 0，未合并而记录关闭 3；Issue：新开 0，记录关闭 0

按本次可见记录回算上期：新开 PR 2，合并 2，未合并而记录关闭 1；这不是团队绩效对比

读取于 2026-12-10T10:26:21.098Z 附近：开放 PR 8，开放 Issue 1（未指派 0）这是读取时快照，不是周末历史状态

本地对账：AVA 与 GitHub REST 的事件编号、时间和当前队列一致 · [PR 来源](https://api.github.com/repos/inclusionAI/ling-cookbook/pulls?state=all&per_page=100) · [Issue 来源](https://api.github.com/repos/inclusionAI/ling-cookbook/issues?state=all&per_page=100)

这里统计公开 Issue 和 PR；记录关闭不代表全部关闭或重开事件，不据此推断发布、采用或个人绩效

## 核对说明

两仓样例来自本地实跑，统计范围和读取时间见上文；原始来源为 GitHub 公共接口，链接打开的是当前记录，不是历史快照；自动运行后，逐项核对文件与周报一起保存在该次 Actions 产物中

这还不是远端运行回执，详见[运行说明](tools/repository-weekly/README.md)与 [Orbis Track A 周报模板](https://github.com/lostlight530/orbis-organizations/blob/e2b572e3f8efe09075cd962a23abb152923e5c7b/templates/software-ecosystem/repository-weekly-report.zh-CN.md)
