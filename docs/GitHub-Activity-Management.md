# GitHub Activity Management — Reusable Agent Playbook

> **Purpose.** A single, self-contained operating manual for the agent that owns GitHub
> activity on a team repository: bootstrap, protected `main`, one-branch/one-PR-per-stream,
> CI triage, review handling, owner merges, and post-merge cleanup.
>
> **How to use.** Give this file to an agent and replace the placeholders:
> `<owner>`, `<repo>`, `<stream>`, `<required-check-1>`, `<required-check-2>`, and the
> verification commands in §10. Everything else is process that transfers unchanged.
>
> **Scope note.** Everything below is the process actually used on NIDAN
> (`MyselfDebdatta/NIDAN-…`). Project-specific names are used as examples only.

---

## 1. Non-negotiable rules

1. **`main` is protected and stable.** Never push, force-push, delete, or rewrite `main`
   directly. The *only* legal way into `main` is a reviewed, CI-verified PR.
2. **One contributor/stream = one feature branch = one PR to `main`.** Name it
   `feature/<stream>` (e.g. `feature/ai`). Open it as a **Draft** while WIP; push all
   incremental updates to that same branch and PR. **Never open a second PR for an update.**
3. **Sync from `origin/main` after every merge.** Fetch and merge/rebase other open feature
   branches so conflicts surface early. Force-push only your own feature branch, and only
   with `--force-with-lease`.
4. **CI must be green before Ready/review/merge.** Both required checks must pass on the
   exact head SHA you intend to merge. No unresolved review threads; conversations resolved.
5. **Merge PRs one by one.** Never batch-merge into `main`.
6. **Preserve the project's safety boundary.** On NIDAN: advisory/non-vital only — no write
   path or UI control for interlocking, signals, routes, points, axle counters, or track
   circuits. `Nidan-Frontend/src/test/safety.test.ts` guards this; never weaken it.
7. **No secrets or build artifacts.** Never commit `.env`, `.venv/`, `venv/`,
   `__pycache__/`, `node_modules/`, `.output/`, `.wrangler/`, `*.sqlite*`, or local artifacts.
8. **Restore any protection you temporarily relax — in the same operation.** Never leave
   `main` unprotected.

---

## 2. Tooling contract

- **Prefer PR tools when available** (T3 Code / MCP): `pull_request_list`,
  `pull_request_read`, `pull_request_update`, `pull_request_merge`, `link_pull_request`,
  `link_pull_requests`, `watch_pull_request`, `unwatch_pull_request`, `ci_logs`, `ci_rerun`.
- **Use `gh` / `git` for everything else**: branch protection (`gh api`), branch and worktree
  cleanup, fetching and fast-forwarding.
- Tool-call shapes used by this playbook:

```js
pull_request_read({
  number: 14, include: ["body", "checks", "threads", "comments"]
})
// → state, isDraft, headBranch, headSha, mergeability, behindBy,
//   checks {passed,pending,failed}, checkRuns[], unresolvedThreads, conversation

pull_request_merge({
  number: 14, expectedHeadSha: "<sha>", method: "merge"
})
// refuses if the head moved after you read it

ci_logs({ number: 14, check: "<check-name>" })   // diagnose a failure
ci_rerun({ number: 14, check: "<check-name>" })  // re-run a flaky check
link_pull_request({ url: "https://github.com/<owner>/<repo>/pull/<n>" })
watch_pull_request({ number: <n>, until: "merged" })
unwatch_pull_request({ number: <n> })
```

- If PR tools are unavailable, the equivalent `gh` commands are `gh pr view/list/checks`,
  `gh pr merge --merge`, and `gh api repos/<owner>/<repo>/pulls/<n>/reviews`.

---

## 3. Phase 0 — Bootstrap an empty repository (once)

Do this **only** when the remote repo is empty.

```bash
git init
git remote add origin https://github.com/<owner>/<repo>.git
# add README.md, .gitignore, .github/ templates + CI + CODEOWNERS + AGENTS.md/CONTRIBUTING.md
git add README.md .gitignore .github/
git commit -m "chore: bootstrap repository baseline"
git push -u origin main
```

Minimum baseline before protection:
- `.gitignore` covering the secrets/artifacts list in §1.7
- `.github/CONTRIBUTING.md` (full Individual PR Workflow)
- `.github/pull_request_template.md` (scope, summary, verification checklist)
- `.github/CODEOWNERS` (optional)
- `.github/workflows/ci.yml` with the required checks named in protection

Then apply branch protection using the payload in §11 and verify it. Create the structured
feature branches and initial Draft/Ready PRs for already-completed work areas (e.g. `docs/`,
`design/`, `frontend/`, `backend/`). Do not commit a half-written workstream — wait for the
owning agent to finish it.

---

## 4. Phase 1 — Branch and PR creation

```bash
git fetch origin
git checkout -b feature/<stream> origin/main
# work, commit
git push -u origin feature/<stream>
```

Open **one** PR to `main`, Draft if WIP, using the PR body template in §13. Subsequent
updates go to the same branch:

```bash
git fetch origin
git merge origin/main          # or: git rebase origin/main
git add <files>
git commit -m "feat(<stream>): concise description"
git push                       # rebase case: git push --force-with-lease
```

After **any** PR merges into `main`, re-sync every other open feature branch (commands above).

---

## 5. Phase 2 — Activity triage loop

Run this whenever asked to "handle GitHub activities" or on a watch wake:

1. `pull_request_list({state:"open"})` — inventory open PRs; note duplicates/drafts.
2. For each PR: `pull_request_read({number, include:["body","checks","threads","comments"]})`.
3. Classify:
   - `state` open? `isDraft` false? `mergeability === "mergeable"`? `behindBy === 0`?
   - `checks.failed` empty, `checks.pending === 0`, required checks success on current `headSha`?
   - `unresolvedThreads === 0`, no unaddressed review comments?
   - PR body claims Draft while `isDraft` is false → fix the stale status line (§13).
4. Failed check → `ci_logs({number, check})`, fix in the **same branch/PR**, push, rerun with
   `ci_rerun`. Never open a new PR for the fix.
5. Merge strictly one PR at a time; re-evaluate the rest after each merge.

---

## 6. Phase 3 — Merge-readiness gate (all must hold)

| # | Condition | How to verify |
|---|---|---|
| 1 | PR open, **not Draft**, base `main` | `pull_request_read` |
| 2 | `mergeability: mergeable`, `behindBy: 0` | `pull_request_read` |
| 3 | All required checks success on the current head SHA | `checkRuns` / `gh pr checks` |
| 4 | No unresolved review threads or unaddressed comments | `include:["threads","comments"]` |
| 5 | Conversations resolved (if enabled in protection) | protection + conversation |
| 6 | Required approval present, **or** explicit owner authorization for the bypass | reviews / user message |
| 7 | Safety boundary test passes and no secrets/artifacts in the diff | CI + diff inspection |
| 8 | The producing agent/workstream is finished (not still writing) | thread status / final handoff |

If any item fails, do not merge — fix in place or report the blocker.

---

## 7. Phase 4 — Owner merge with enforced protection

**Why this exists:** with `enforce_admins: true` and a required-review rule, even the
repository owner cannot merge their own PR without an approving review. If the owner
explicitly authorizes the merge ("merge it as owner, I am telling you"), use the temporary
bypass below. This is the exact NIDAN procedure.

```
1. Pass every item in §6 on the exact head SHA.
2. link_pull_request({url}) — link the PR to the managing thread as the next call.
3. Fix any stale "Draft" status line in the PR body via pull_request_update.
4. Capture expectedHeadSha = current headSha.
5. gh api --method DELETE repos/<owner>/<repo>/branches/main/protection/enforce_admins
6. pull_request_merge({number, expectedHeadSha, method:"merge"})
   (plain gh fallback: gh pr merge <n> --merge)
7. IMMEDIATELY restore the FULL protection payload from §11 (not just enforce_admins).
8. Verify protection equals the pre-merge snapshot.
9. Proceed to §8 cleanup.
```

**Rollback discipline:** if step 6 fails, still execute step 7 before doing anything else.
Treat steps 5–7 as one transaction. Never use `enforce_admins: false` as a convenience —
only an explicit owner instruction justifies it, and the window must be seconds long.

> IMPORTANT: the GitHub REST subresource `PUT .../protection/enforce_admins` can return
> `404` even while protection exists. Restore with the **full** `PUT .../branches/main/protection`
> payload from §11 — that is the tested path.

---

## 8. Phase 5 — Post-merge cleanup and sync

```bash
git fetch origin --prune
git push origin --delete feature/<stream>        # remote branch
git merge --ff-only origin/main                  # local main FIRST
git branch -d feature/<stream>                   # then local branch (now fully merged)
git worktree list
git worktree remove "<path-to-worktree>"
git status --short                               # must be empty
git ls-remote --heads origin                     # must show only refs/heads/main
```

Order matters: deleting the local branch **before** fast-forwarding `main` produces
`error: the branch ... is not fully merged`. Fast-forward first, delete second.

**Windows long-path issue:** `git worktree remove` can report `Filename too long` and still
deregister the worktree while leaving the directory. Remove the leftover directory with
long-path support:

```powershell
$dir = Get-ChildItem '<worktrees-root>' -Directory |
  ForEach-Object { Get-ChildItem $_.FullName -Directory |
    Where-Object { $_.Name -like 'feature-*' } |
    Select-Object -First 1 -ExpandProperty FullName }
if ($dir) { Remove-Item -LiteralPath ("\\?\" + $dir) -Recurse -Force }
git worktree prune
```

Also remove temporary review worktrees (e.g. `<temp>/.../nidan-review2`) once the PR is
merged and they are clean. Do **not** touch a worktree belonging to a still-running agent:
check thread status first; if it is active, leave it and re-clean after it finishes. A child
thread woken by the merge may recreate its local branch/worktree — verify again at handback.

Final state to assert: **0 open PRs**, only `main` on the remote, local `main == origin/main`,
clean working tree, no stale worktrees, no watches outstanding.

---

## 9. Phase 6 — Linking, watching, and handoff (T3 Code)

- Link every PR you create, take over, or push to: `link_pull_request` / `link_pull_requests`
  (full URL, every stack layer), as your **next call** after taking ownership.
- Call `watch_pull_request` only when you are waiting on checks/reviews or asked to babysit.
  A wake is **not** a merge decision — re-check readiness yourself.
- Before handback, `unwatch_pull_request` on every PR you watch. Do not sleep, poll, or use
  `gh --watch`.
- A child/delegated thread's last line after PR work:

```
PR <full URL>, head <SHA>, checks and reviews <state>
```

- Never message or modify a thread merely attached as reference context.

---

## 10. Phase 7 — Verification quick reference

Replace these with your project's commands. NIDAN uses:

```bash
# Frontend (includes the non-vital safety test via vitest)
cd Nidan-Frontend
bun install --frozen-lockfile
bunx tsc --noEmit
bun run lint
bunx vitest run        # runs src/test/safety.test.ts
bun run build

# Backend
cd backend
ruff format --check .
ruff check .
pytest -q

# AI engine
python -m ruff format --check ai && python -m ruff check ai
python -m pytest ai/tests -m "not slow and not integration" -q
python -m pytest ai/tests -m slow -q
```

Windows note: local CRLF normalization can cause Prettier "line ending" lint errors that do
not occur in Linux CI. Confirm the only reported issue is line endings; CI is authoritative.

---

## 11. Branch protection reference payload

```bash
# Read current state first
gh api repos/<owner>/<repo>/branches/main/protection

# Apply / restore (full payload — also the fix for the enforce_admins 404)
@'
{
  "required_status_checks": {
    "strict": true,
    "contexts": ["<required-check-1>", "<required-check-2>"]
  },
  "enforce_admins": true,
  "required_pull_request_reviews": {
    "required_approving_review_count": 1,
    "dismiss_stale_reviews": true,
    "require_code_owner_reviews": false,
    "require_last_push_approval": false
  },
  "restrictions": null,
  "required_linear_history": false,
  "required_conversation_resolution": true,
  "allow_force_pushes": false,
  "allow_deletions": false,
  "block_creations": false,
  "lock_branch": false,
  "allow_fork_syncing": false
}
'@ | gh api --method PUT --input - repos/<owner>/<repo>/branches/main/protection
```

Target state: `enforce_admins: true`, 1 required review, strict required checks, no force
push, no deletions, conversation resolution on.

---

## 12. Pitfall playbook

| Symptom | Cause | Fix |
|---|---|---|
| `mergeable_state: blocked` but all checks green | Required review unmet + `enforce_admins` | Owner bypass §7, or obtain an approval |
| `PUT .../protection/enforce_admins` → 404 | Subresource endpoint unreliable | Use the full protection `PUT` from §11 |
| `branch ... is not fully merged` on `git branch -d` | Local `main` not yet fast-forwarded | `git merge --ff-only origin/main` first, then delete |
| `Filename too long` on `git worktree remove` | Windows MAX_PATH | Long-path removal in §8, then `git worktree prune` |
| PR body says Draft, PR is Ready | Stale manual checkbox | `pull_request_update` with corrected status line |
| Local branch/worktree reappears after merge | Woken child thread recreated it | Confirm thread idle, then re-clean in §8 |
| Lint fails only on CRLF | Windows checkout normalization | Confirm no other rule fired; trust Linux CI |
| "not slow" pass but slow gate inflated | Concurrent benchmark runs | Re-run the timing gate standalone |
| CI failure after push | Real defect or fixture assumption | `ci_logs`, fix in same branch/PR, `ci_rerun` |

---

## 13. Templates

**PR body skeleton** (matching `.github/pull_request_template.md`):

```markdown
## Workstream / Branch
- Stream: `feature/<stream>`
- Status: [ ] Draft (WIP) / [x] Ready for review (N/N CI checks green; no unresolved threads)

## Summary
<!-- What changed and why; list negative results and deviations honestly -->

## Verification
- [ ] Branched from latest `main` and synced with `origin/main`
- [ ] Updating the same single branch/PR (no duplicate PRs)
- [ ] Required CI checks pass on the current head SHA
- [ ] Safety boundary preserved; no secrets or build artifacts committed
```

**Owner merge announcement:**

```markdown
Verified PR #<n>: Ready, mergeable, 0 behind, N/N checks green, 0 unresolved threads.
Merging as owner with a temporary enforce_admins bypass; full branch protection restored.
Cleanup: remote/local branch deleted, worktree removed, main fast-forwarded to <sha>.
```

**Final handoff line:**

```
PR https://github.com/<owner>/<repo>/pull/<n>, head <SHA>, checks and reviews <state>
```

---

## 14. One-page checklist

- [ ] Remote identified; `gh` authenticated; PR tools available and used where required
- [ ] `main` protection snapshot recorded
- [ ] Open PRs inventoried; each classified by readiness (§6)
- [ ] All 8 readiness conditions pass on the exact head SHA
- [ ] PR linked to the managing thread; stale status line fixed
- [ ] Owner authorization explicit (if bypass needed)
- [ ] `enforce_admins` removed → merged with `expectedHeadSha` → full protection restored → verified
- [ ] Remote branch deleted; `main` fast-forwarded; local branches deleted; worktrees removed
- [ ] 0 open PRs; only `main` on remote; clean tree; no watches
- [ ] Deviations/sign-offs disclosed honestly in the handoff (a merge is not a sign-off)
