---
name: run-and-verify
description: Install, build, test and smoke-check the shop app. Use in the Test stage.
---

1. `npm ci`
2. `npm run build` must succeed.
3. `npm test` must pass.
4. Start `npm run dev`, fetch `http://localhost:5173/` and confirm it returns HTML; then stop it.
5. Read the PR diff and check each acceptance criterion in the `spec` artifact has a test or a visible UI path.
6. Put the commands and their results in the `test_report` artifact.
