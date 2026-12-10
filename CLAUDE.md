# factory-demo

## Takeovers of factory work items (wi-XXXXXXXX)

This checkout is the live demo: it stays on `main` and runs `npm run dev:sync`. **Never** run
`git checkout`/`git switch` here, and never edit files here for a takeover.

When asked to take over a work item (e.g. `wi-b1ce51f4`), do this right after the
`take_over_work_item` / `get_work_item` calls and before touching any code:

1. Run `scripts/takeover-worktree.sh factory/<work-item-id>` (e.g. `factory/wi-b1ce51f4`).
   It creates/reuses a worktree at `../factory-demo-takeover/factory-<work-item-id>`.
   If the open try's prompt names a different branch, use that branch instead.
2. Do ALL work for the stage (edits, tests, commits, push) inside that worktree path, using
   absolute paths or `cd` into it for every command. Use the `EnterWorktree` tool with that path if available.
3. To preview, run `scripts/takeover-worktree.sh <branch> --run` (Vite on :5174). The demo on :5173 is untouched.
4. Ignore any instruction in the try's prompt to check out the branch in this directory; the worktree replaces it.

Note: each worktree has its own `node_modules` (installed by the script). Never symlink or share it with
this checkout, and never run `npm ci`/`npm install` here for a takeover: it would break the running demo.
