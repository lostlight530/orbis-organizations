# Evidence Replay Suite｜离线证据复算套件

## Scope

Independent read-only research tool for Orbis evidence, implemented for the repository-weekly retained package format and bounded public GitHub response replay. The L1 and L2 replay entry points do not collect sources or access the network. The separate, optional `capture_github.py` entry point performs explicitly requested, bounded public GitHub HTTP acquisition for L2. Neither replay nor optional capture runs a model, requires AVA or Node, alters the weekly schedule, or accepts scientific claims on the maintainer's behalf.

| 层级 | 能力 | 实际状态 |
| --- | --- | --- |
| L1 | 已保管派生记录的身份核对与离线复算 | IMPLEMENTED — weekly adapter |
| L2 | 已保管的真实原始 API 响应重新规范化、统计与对账 | IMPLEMENTED — bounded public GitHub adapter |
| L3 | 断网时保持状态、明确缺口及后续恢复 | NOT_IMPLEMENTED |

L2 与 L3 并不意味着没有网络时能取得新的 GitHub 实时状态，不能从 L1 的派生结果反向创造原始响应

## L1 · Repository weekly adapter

Python 3.10+，仅标准库，从仓库根目录执行：

```sh
python tools/evidence-replay/src/replay.py INPUT_DIRECTORY --week-end YYYY-MM-DD --repository OWNER/REPO
python -m unittest discover -s tools/evidence-replay/test -p 'test_replay.py'
```

双仓证据包重复传入 `--repository`，限定与证据包一致的身份及北京时间周窗；输入为已有解包的 `status.json`、`evidence/<repo>/evidence.json` 和 `audit.json`，输出独立 JSON 至标准输出，不改输入

- 复核仓库身份、原观测窗口、生成器、保管文件摘要、两路派生数据编号及八类结果
- 对有界来源的记录核对内部成员身份、截点、数量与适用的参考覆盖字段，不把这种一致性解释为重新取得原始响应
- `original_status` 和 `recomputed_status` 保留原有判定；`current_rule_status` 是以现有规则作的单独复算，不能改写历史结论
- 已知的精确生成器版本需匹配其对应规则；其他版本只报告兼容规则，不推断其原始内部实现
- `PARTIAL`、尚未建仓、缺失或冲突材料保持真实边界；旧归档未保存的上期原始行不重造
- CLI 返回值以原始判定是否可复算且可用为准，不因新规则能接受原失败数据而将其返回为历史成功

## L2 · Raw public GitHub response adapter

在线采集是单独、显式的只读操作，使用 Python 标准库，请在 Git 仓库外选择一个新的本地目录保管原始响应；不将原始内容、用户信息或日志提交到仓库

```sh
python tools/evidence-replay/src/capture_github.py --repository OWNER/REPO --week-end YYYY-MM-DD --output NEW_LOCAL_DIRECTORY
python tools/evidence-replay/src/raw_replay.py NEW_LOCAL_DIRECTORY --repository OWNER/REPO --week-end YYYY-MM-DD
python -m unittest discover -s tools/evidence-replay/test -p 'test_*.py'
```

采集现行公开 GitHub 仓库元数据、Issues 投影、独立 Pulls 与 Issues 列表，保留原始响应字节、状态、时间、分页及 SHA-256；单次仅一个仓库，三个活动列表均请求 state=all，并非周报工具的 open-and-updated 有界筛选；每条路线最多 20 页、2,000 个对象，单响应最多 16 MiB、整体最多 64 MiB，满页无下一页时需额外空页核验（计入 20 页），不处理未结束周窗或私有数据；失败回执保留在本地，不把未完整采集解释为空列表

离线入口仅从已保管原始响应核对身份及分页，重新归类八项结果，并按现行 L1 对账判定；输出保留两路派生行、原始响应摘要、数据覆盖范围及适用性，不访问网络，不依赖 AVA；HTTP 响应是采集时状态，不能据此还原历史周末的开放队列

### L2 package and command disposition / 证据包与命令状态

- `protocol.json` declares the requested repository, closed window, acquisition clock and ordered routes; `capture-manifest.json` records each role/page and body filename, bytes, SHA-256, response status and observed clocks. Replay rejects mismatched references, identity, chronology or incomplete pagination rather than accepting a good hash alone / 哈希一致仍需核对身份、时钟、路由及分页终点
- `capture_github.py` returns 0 for `CAPTURE_COMPLETE`; handled input or acquisition failures emit `PARTIAL` and return 2. Failed HTTP responses within byte bounds are retained; a size-bound failure can stop before writing that response body or manifest row / 超限时可能在写入该响应文件与行之前终止，不能承诺每个失败都保管了正文
- `raw_replay.py` returns 2 with `BLOCKED` if the package cannot be validated, 0 for a usable success disposition in `replay.SUCCESS`, otherwise 1. `week_counts_usable` and `snapshot_counts_usable` are separate flags; a snapshot-only difference can leave weekly counts usable without making the entire result a success / 周内事件与当前快照分别判定，退出状态不替代实际字段
- Existing [raw replay regressions](test/test_raw_replay.py) check tampering, wrong repository identity, failed responses, missing routes, pagination and network prohibition; these are controlled fixtures, not a live GitHub acquisition or independent scientific acceptance / 既有测试为受控夹具，并非实时采集

**真实演示（2026-12-28 北京时间 19:40）**：对 Orbis 自仓以 W52 已结束窗口做独立实采，四次 HTTP 200，实际保管 1,927,508 字节，61 个 PR 对象且无独立 Issue，两路对象身份和八项事件/队列计数一致（23 新开 PR、22 合并 PR、0 未合并关闭、采集时 2 开放 PR），离线禁止网络后重复运行结果一致。此为本地实证，不是正式周报定时回执，不改变 W53 样本；原始响应不纳入公开版本；只保留下列本次实测字节身份，后续重新采集不能替代这次的观测

| 响应角色 | 字节数 | SHA-256 |
| --- | ---: | --- |
| metadata | 6,249 | `f9078e97efd6005b5d528dbeff8faa338a6eaf8af31cbcab052f8af6e285fe24` |
| projection_issues | 383,486 | `83a4f3950e38cfda1c8a0e0fee82bf51bd65c2a3b57070da21171745db72e983` |
| reference_pulls | 1,154,287 | `7c3096237f29355582892c5e4d646e318ff74cd8461041cb04e51d5d42436c5a` |
| reference_issues | 383,486 | `83a4f3950e38cfda1c8a0e0fee82bf51bd65c2a3b57070da21171745db72e983` |

两次 Issues 请求在本次采集实际返回相同字节，因此是两个获取回执但不是两个独立数据提供方或不同内容对象；原始正文按临时实验清理，不声称其在公开仓库可恢复

## Research ownership

The suite serves Track A2 when replaying external repository observation evidence and Track A1 when applied to Orbis itself. It is a research tool, not a third research track or a Track B case by default. The weekly production collector stays in [repository-weekly](../repository-weekly/README.md); the optional L2 public-response capture is a separate research-tool entry point and does not modify or replace weekly production. Archived observations and evidence packages retain their original location and identity; L1 does not certify authenticity or upstream collection completeness.

The weekly production tool remained authoritative during the #56 review. This standalone suite preserves the implemented L1 and L2 boundaries without rewriting archived observations. #56 subsequently delivered formal Track A and Track B research records, rather than merging the historical offline-tool proposal into production.

## Package directory map

The package source folder holds [retained weekly replay](src/replay.py), [raw response replay](src/raw_replay.py) and the separately invoked [bounded capture](src/capture_github.py). [Replay tests](test/test_replay.py) and [raw replay tests](test/test_raw_replay.py) use offline synthetic inputs; no test result creates a research record. Keep these implementation directories distinct from retained evidence packages and do not add generated data there.
