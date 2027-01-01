# Repository workflows

[weekly.yml](weekly.yml) is the active weekly reporting workflow. Its reporting window, scope and result semantics are documented in the [weekly tool](../../tools/repository-weekly/README.md). Native workflow execution and Track B Agent attempts are different populations. Change only with scoped evidence and authorization; a documentation handoff does not trigger a workflow.

[verify-tools.yml](verify-tools.yml) verifies changes to the two research tools on pull requests. The affected replay or weekly tool runs its existing offline test suite; editing the verification workflow exercises both. The tests verify bounded local behavior, not source collection, weekly report production or scientific acceptance. Unrelated research documents do not trigger the tool workflow, and new files within a tool are not rejected simply because they are new.
