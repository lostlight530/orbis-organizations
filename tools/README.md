# Research tooling

Two independent active tools: [repository-weekly](repository-weekly/README.md) produces bounded public repository reports, and [evidence-replay](evidence-replay/README.md) replays retained evidence offline with an explicit optional capture route. The weekly package uses Node/AVA; replay uses Python standard library. Their `src/` and `test/` paths are package implementation and synthetic test internals, not research data. Maintain only for actual tool changes and verify tests without triggering scheduled acquisition.
