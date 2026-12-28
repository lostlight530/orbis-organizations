# Evidence Replay Suite｜离线证据复算套件

## Scope

Independent read-only research tool for Orbis evidence, presently implemented only for the repository-weekly retained package format. It does not collect sources, run a model, require AVA or Node, alter the weekly schedule, or accept scientific claims on the maintainer's behalf.

| 层级 | 能力 | 实际状态 |
| --- | --- | --- |
| L1 | 已保管派生记录的身份核对与离线复算 | IMPLEMENTED — weekly adapter |
| L2 | 已保管的真实原始 API 响应重新规范化、统计与对账 | NOT_IMPLEMENTED in this suite |
| L3 | 断网时保持状态、明确缺口及后续恢复 | NOT_IMPLEMENTED |

L2 与 L3 并不意味着没有网络时能取得新的 GitHub 实时状态，不能从 L1 的派生结果反向创造原始响应

## L1 · Repository weekly adapter

Python 3.10+，仅标准库，从仓库根目录执行：

```sh
python tools/evidence-replay/src/replay.py INPUT_DIRECTORY --week-end YYYY-MM-DD --repository OWNER/REPO
python -m unittest discover -s tools/evidence-replay/test -p 'test_replay.py'
```

双仓证据包重复传入 `--repository`，限定与证据包一致的身份及北京时间周窗。输入为已有解包的 `status.json`、`evidence/<repo>/evidence.json` 和 `audit.json`，输出独立 JSON 至标准输出，不改输入

- 复核仓库身份、原观测窗口、生成器、保管文件摘要、两路派生数据编号及八类结果
- 对有界来源的记录核对内部成员身份、截点、数量与适用的参考覆盖字段，不把这种一致性解释为重新取得原始响应
- `original_status` 和 `recomputed_status` 保留原有判定；`current_rule_status` 是以现有规则作的单独复算，不能改写历史结论
- 已知的精确生成器版本需匹配其对应规则；其他版本只报告兼容规则，不推断其原始内部实现
- `PARTIAL`、尚未建仓、缺失或冲突材料保持真实边界；旧归档未保存的上期原始行不重造
- CLI 返回值以原始判定是否可复算且可用为准，不因新规则能接受原失败数据而将其返回为历史成功

## Research ownership

The suite serves Track A2 when replaying repository observation evidence. It is a research tool, not a third research track or a Track B case by default. The online collector stays in [repository-weekly](../repository-weekly/README.md). Archived observations and evidence packages retain their original location and identity; L1 does not certify authenticity or upstream collection completeness.

The previous online tool remained authoritative during #56's review. This standalone suite continues its bounded L1 work without importing the old README or rewriting archived observations.
