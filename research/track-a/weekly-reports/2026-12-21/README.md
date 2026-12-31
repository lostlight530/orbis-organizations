# W52 — Native weekly delivery and bounded comparison | 原生周报交付与有界对账

**Observation route / 观测路线：A2 — Cross-repository Observation | 仓外仓库观测**

Window: 2026-12-21 00:00–2026-12-28 00:00 Asia/Shanghai, exclusive end; UTC [2026-12-20T16:00:00Z, 2026-12-27T16:00:00Z). This is the last W52 cohort of Assets Knowhere and Ling Cookbook, not a W53 observation

北京时间 2026-12-28 的 [A-010](../../observations/A-010.md) 最后有界字段续查已经独立登记，不能替代原生周报；本记录核验实际完成的手动运行及其交付证据，不补写定时运行

## Observed run and result | 实际运行及结果

- [Run 52281901067](https://github.com/lostlight530/orbis-organizations/actions/runs/52281901067), attempt 1, workflow_dispatch, exact generator [6353f68](https://github.com/lostlight530/orbis-organizations/commit/6353f68eba7d68ec319297a825da2158f646e8ac)
- Actual run 2026-12-28T11:06:25Z–11:07:02Z; [job 161683989549](https://github.com/lostlight530/orbis-organizations/actions/runs/52281901067/job/161683989549), success, all ten listed steps successful
- Report output was read from the actual job log; artifact [18043383004](https://github.com/lostlight530/orbis-organizations/actions/runs/52281901067/artifacts/18043383004), six files uploaded, 12,861 bytes. Provider expiry 2027-01-11T11:07:00Z; the log and artifact metadata agree. Original package was examined during the earlier maintenance attempt; no new ZIP retrieval or byte-level hash computation is claimed by this later readback

| Repository | Opened PR | Merged PR | Closed unmerged PR | Opened / closed Issues | Open PR / Issue / unassigned Issue at collection | Reconciliation |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| lostlight530/assets-knowwhere | 27 | 27 | 0 | 0 / 0 | 0 / 0 / 0 | MATCH |
| inclusionAI/ling-cookbook | 8 | 0 | 0 | 0 / 0 | 25 / 1 / 0 | OPEN_TIME_DIFFERENCE |

The preceding period's reported results are 27 openings/27 merges/0 closed-unmerged for Assets (OPEN_TIME_DIFFERENCE), and 12 openings/2 merges/3 closed-unmerged for Ling (SNAPSHOT_TIME_DIFFERENCE). Keep these historical comparator statuses distinct from W52. The Ling discrepancy is a one-second difference in the creation field of [PR #42](https://github.com/inclusionAI/ling-cookbook/pull/42), retained in A-010 and the original comparison. Same identity and same window membership are not exact timestamp equality

本次原生周报采用 GitHub 公开对象的双路投影及有界对账，固定 [周报工具版本](https://github.com/lostlight530/orbis-organizations/tree/6353f68eba7d68ec319297a825da2158f646e8ac/tools/repository-weekly)；两路同一平台而非独立提供方，开放队列为采集当时的状态：与 A-010 早前 Ling 24 项开放 PR 的差异不能自动归为 W52 窗口事件；此前失败回执与未知范围保留，见[维护记录](../../../../tools/repository-weekly/README.md)；本次成功不覆盖此前失败，也不宣称补齐历史不可见状态

## Interpretation and next series | 解释及后续样本

Equal weekly event totals and different open-queue stocks are separate measures. The current 27/27 Assets event counts do not demonstrate productivity or adoption; Ling's retained activity and timing discrepancy do not establish an absence of unobserved actions. The actual report and artifact receipt establish tool delivery, not independent scientific acceptance

W53 自北京时间 12 月 28 日开始另建 AgentScope 序列，保留 Assets Knowhere；此前 Ling 样本不被改写；W53 原生周报尚未到期，本记录不提前执行、不合并样本、不推断跨轨关系，NO CONCLUSION

## Dated exact artifact recovery · 2026-12-31 Asia/Shanghai | 原始运行产物补档

During the December 31 midday maintenance, the original Actions artifact [18043383004](https://github.com/lostlight530/orbis-organizations/actions/runs/52281901067/artifacts/18043383004) was retrieved directly through the GitHub artifact download interface, before its listed expiry. It is the successful December 28 **manual** run 52281901067, attempt 1, and not the December 30 run [52694872152](https://github.com/lostlight530/orbis-organizations/actions/runs/52694872152), which concerns an Orbis self-diagnostic. No workflow was rerun and no W53 report was produced.

The exact recovered ZIP is 12,861 bytes; locally computed SHA-256 `04f1ad993250eaa5c5c3a1a2d6f44f946caf637f4df2cbc34c3e1bcba5377588` matches the provider-reported digest. ZIP CRC verification passed for all six entries. The six original UTF-8 files are retained below without byte normalization; this archive stores their public derived data, not raw HTTP response bodies or the ZIP transport container itself.

| Original member | Bytes | SHA-256 |
| --- | ---: | --- |
| [WEEKLY.md](WEEKLY.md) | 2,545 | `9c9cecf4571ebcac4adbc1b73e9bacb5b0f17304aeb656d52260d49c4355bcf0` |
| [evidence/inclusionAI--ling-cookbook/audit.json](evidence/inclusionAI--ling-cookbook/audit.json) | 3,178 | `66429b30e7f81fe3bd2e008827bb5075933c222d83042547e390a5327ac05f68` |
| [evidence/inclusionAI--ling-cookbook/evidence.json](evidence/inclusionAI--ling-cookbook/evidence.json) | 35,213 | `d058df8821401c71dfaaee51f3f9f7fc69134d477cd485b3f047fd719362eaf8` |
| [evidence/lostlight530--assets-knowwhere/audit.json](evidence/lostlight530--assets-knowwhere/audit.json) | 4,170 | `d7108d3cb4412126659e3c5257677e2c112ba083ea11a4b0f715989f405fa609` |
| [evidence/lostlight530--assets-knowwhere/evidence.json](evidence/lostlight530--assets-knowwhere/evidence.json) | 46,186 | `615e2df1d678264aafd8927e9c2d72e3be779c50c106086ba5157a04c636310d` |
| [status.json](status.json) | 2,120 | `56be2926c8252c5f2bfc60cb281c5f0f49ece67e8b416a60468e8a59089e73be` |

The [original report](WEEKLY.md) and [status](status.json) record the W52 window ending 2026-12-28 00:00 Shanghai and generator `6353f68eba7d68ec319297a825da2158f646e8ac`, Node v24.24.0, AVA 4.0.7, run 52281901067 attempt 1. The current [L1 replay tool](../../../../tools/evidence-replay/README.md), invoked against the recovered original six-file directory with that window and both original repositories, returned exit 0 without new source acquisition: Assets MATCH and Ling OPEN_TIME_DIFFERENCE, in both original-status recomputation and current rule assessment. The eight metric rows on each route reconcile to the original result, with the recorded one-second Ling timestamp qualification preserved. This is retained-derived evidence replay, not reconstruction of historical raw GitHub responses or independent scientific acceptance.

中文：补档仅恢复12月28日原始手动运行产物的六个字节文件，校验完整ZIP身份、文件摘要及离线复算，保留两仓原判定和时间差异；不把12月30日自身诊断并入该期，不提前生成W53或12月最终结果
