# First repository weekly report | 首次远端周报案例

**[Read the weekly report | 阅读周报](WEEKLY.md)** · **Track A — Software Ecosystem Evolution**

## What this case tests | 案例问题

Can one read-only workflow produce a readable brief for maintainers of two public repositories and let another reader trace its counts and suggested next steps back to GitHub?

同一套只读流程，能否给两个公开仓库生成维护者能直接读的周报，并让读者查回事件计数和跟进建议的依据？

- Unit and scope: public Issue and PR records in `lostlight530/assets-knowwhere` and `inclusionAI/ling-cookbook`
- 统计窗口：北京时间 2026-11-30 00:00 至 2026-12-07 00:00，含起点、不含终点；开放队列是读取时快照，不是周末历史状态
- Method: [Orbis Track A weekly template](../../../../templates/software-ecosystem/repository-weekly-report.en.md) · [Workflow at the generating commit](https://github.com/lostlight530/orbis-organizations/blob/ab78775b08f8da8cee78a3af115c6838328e6197/.github/workflows/weekly.yml)
- AVA 的固定 SQL 生成统计，再用 GitHub REST 核对事件编号和时间；两条读取路径来自同一平台；正文的跟进建议是编辑判断，不是模型输出或维护者已作出的决定

## What happened | 结果与边界

[GitHub Actions run #48529137320](https://github.com/lostlight530/orbis-organizations/actions/runs/48529137320) · manual dispatch · attempt 1 · success

| Repository / 仓库 | PR opened / 新开 | PR merged / 合并 | PR closed unmerged / 未合并关闭 | Readback / 对账 |
| --- | ---: | ---: | ---: | --- |
| assets-knowwhere | 42 | 42 | 0 | [MATCH](evidence/lostlight530--assets-knowwhere/audit.json) |
| Ling Cookbook | 4 | 0 | 3 | [MATCH](evidence/inclusionAI--ling-cookbook/audit.json) |

这次运行证明周报能生成、产物能回读、声明范围内的事件可以对账；第一个仓库在窗口中途建立，因此不能把它当作完整的七天历史；记录的关闭时间也不能还原所有关闭与重开；不以此推断项目健康、实际采用或科研验收

本案例只确认手动运行和产物核对，不证明定时首跑，也不构成 Track B 记录；不将其他本地试验或空周验证混入本次远端运行

## Original output | 原始产物

- [Run status and scope | 运行身份与范围](status.json)
- Generator commit: `ab78775b08f8da8cee78a3af115c6838328e6197` · Node `v24.23.0` · AVA `4.0.7`
- Artifact: `orbis-weekly`, ID `16395049139` · ZIP SHA-256: `c8e309758cae73f0e77a966a4b6ea53651b1e045eae190f0ed9db667c661d69a`
- Archive verification: 2026-12-10 UTC. The ZIP matched GitHub's artifact digest, and all six entries were kept at their original relative paths without editing their bytes
- README 是归档说明，不是产物内容；原 ZIP 未重复提交；除本说明外，下列六个文件均直接来自此次运行

| File / 文件 | Bytes / 字节 | SHA-256 |
| --- | ---: | --- |
| [`WEEKLY.md`](WEEKLY.md) | 4411 | `6b0241a642f1f3a2fb29bbf0484f268ecb3688d25ac81b53fc78e0f6f59956c1` |
| [`evidence/inclusionAI--ling-cookbook/audit.json`](evidence/inclusionAI--ling-cookbook/audit.json) | 2939 | `d5e859d8758a76a7e350365c830ed9506087bc439044f5dbbadb8ffcbd9056a2` |
| [`evidence/inclusionAI--ling-cookbook/evidence.json`](evidence/inclusionAI--ling-cookbook/evidence.json) | 10461 | `15a880ec5deb474a1b00d8e08534333562b53ce26694beceeefb4c473112a70c` |
| [`evidence/lostlight530--assets-knowwhere/audit.json`](evidence/lostlight530--assets-knowwhere/audit.json) | 3764 | `80e9ea624e233646a05db2570ee2af0992beae9ed5e895710efa4b83b626e36b` |
| [`evidence/lostlight530--assets-knowwhere/evidence.json`](evidence/lostlight530--assets-knowwhere/evidence.json) | 32932 | `f8f6dd2b278d0df949d837c388c21f31a6b864bb5e851cb6b8cb83ce2efff84c` |
| [`status.json`](status.json) | 1886 | `2c0202ff397ac4edce1a795ef19a80651f01546275a59959e4b6ebc11ea5ea67` |
