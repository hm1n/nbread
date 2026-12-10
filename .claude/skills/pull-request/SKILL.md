---
name: pull-request
description: Push the current work to a properly named branch and open a concise GitHub pull request in Korean.
---

<!-- @format -->

# Pull Request

Push committed work and open a GitHub pull request.

## When to use

Use this skill when:

- Changes are committed and ready for review.
- The user asks to push and open a PR.

Do not use this skill for:

- Making commits. Use `/gh-commit` first.
- GitHub Issues

---

## Branch name

Always push to a branch named:

```
{tag}/#{issue-number}-{keyword}
```

- `tag`: the commit convention type that best describes the PR. `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `style`.
  - If the commits mix types, pick the type of the main change.
- `issue-number`: the related GitHub issue number.
  - Find it from the user's request, commit messages, or the conversation.
  - If it cannot be found, ask the user. Do not guess.
- `keyword`: 2~4 English words in kebab-case that describe the work.
  - Example: `feat/#1-ui-prototype`, `docs/#1-motion-guide`, `fix/#12-review-undo`

### Do not use temporary branch names

- Orca and other worktree tools create temporary branches such as `hm1n/ui` or random names. Never push or open a PR from these names.
- If the current branch does not match the format, create the correct branch from the current HEAD and push that instead:

  ```bash
  git push -u origin HEAD:refs/heads/{tag}/#{issue}-{keyword}
  ```

  - Pushing `HEAD:` to the new name keeps the worktree untouched. Do not rename or delete the worktree's local branch.
- If a branch with the same name already exists on the remote, stop and ask the user.

---

## Before pushing

1. Check `git status`. Uncommitted changes are not included. Tell the user if any exist, except files that are always auto-generated such as `next-env.d.ts`.
2. Check that the commits since the base branch (usually `main`) all belong to this PR. If unrelated commits are included, ask the user.
3. Run the project's check command if one exists, such as `npm run check`. If it fails, report the failure and ask before opening the PR. Pre-existing failures unrelated to this PR can be mentioned in the PR body instead.

---

## PR content

- Follow `.github/pull_request_template.md` if the repository has one.
- **Write in Korean, short and to the point.** Reviewers should understand the PR in 30 seconds.
- Title: `{tag}: {한 줄 요약}`, matching the commit message style.
- Summary: 3~5 bullet points of what changed and why. Describe results, not the process.
  - Do not list every file or every commit.
  - Do not repeat what the diff already shows.
- Review points: only things a reviewer must look at, open decisions, or known issues. Remove the section if there are none.
- Issue link:
  - Use `Closes #N` only when this PR completes the issue.
  - Use `Refs #N` when the issue continues with more PRs.
- End the body with the attribution line required by the environment, if any.

---

## Steps

1. Decide the branch name. Show it to the user in the final report.
2. Push with `git push -u origin HEAD:refs/heads/{branch}`.
3. Create the PR with `gh pr create --base main --head {branch} --title ... --body-file ...`.
   - Write the body to a temporary file to keep line breaks intact.
4. Report the PR URL and branch name to the user.
