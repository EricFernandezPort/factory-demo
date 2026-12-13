---
name: run-and-verify
description: Install, build, test and smoke-check the shop app. Use in the Test stage.
---

1. `npm ci`
2. `npm run build` must succeed.
3. `npm test` must pass.
4. Start `npm run dev`, fetch `http://localhost:5173/` and confirm it returns HTML; then stop it.
5. Read the PR diff and check each acceptance criterion in the `spec` artifact has a test or a visible UI path.
6. Duplicate-constant check (required). On the PR branch, find every numeric business constant
   (shipping fee, free-shipping threshold, prices) that is written as a literal in more than one
   place under `src/` (code, JSX text, tests excluded). For example:
   `grep -rnE '\b75\b|7\.99' src --include=*.js --include=*.jsx | grep -v test`
   Ignore coordinates inside SVG `d="..."` paths (for example in `src/design/PortGlyph.jsx`). Report each hit as `{"value": "<number>", "locations": ["src/a.js:12", "src/b.jsx:20"]}`
   in the `duplicated_constants` artifact (JSON array). Use `[]` only if every constant is
   defined once and imported everywhere else. Do not fix them; report only.
7. Put the commands and their results in the `test_report` artifact, and always report
   `duplicated_constants`, even when it is empty.
