# git commands

## inspect changes and history
### working tree status

```sh
# Show staged, unstaged, and untracked changes
git status

# Short summary
git status --short
```

### compare changes

```sh
# Compare working tree with the index
git diff

# Compare staged changes with the latest commit
git diff --staged

# Compare the working tree with the index for one file
git diff <path>
```

### inspect commits

```sh
# Show commit history (newest first)
git log

# Compact graph of all branches
git log --oneline --graph --decorate --all

# Show a commit and its changes
git show <commit>

# Show who last changed each line in a file
git blame <path>
```

## staging and commit
### stage files to "index"

```sh
git add <path>

# Stage all changes in the current directory
git add .
```

### commit staged files

```sh
git commit -m "Describe the change"
```

### stage changes and deletions (no new files), then commit staged files

```sh
git commit -am "Describe the change"
```

### git stash
```
# Save tracked changes and clean the working tree
git stash

# Save changes with a message
git stash push -m "message"

# Also include untracked files
git stash push -u

# List saved stashes
git stash list

# Inspect latest stash
git stash show -p

# Reapply latest stash and keep it saved
git stash apply

# Reapply a specific stash and keep it saved
git stash apply stash@{n}

# Reapply latest stash and remove it from the list
git stash pop

# Remove a specific stash
git stash drop stash@{n}
```

### remove untracked files
```
# Preview which untracked files and directories would be removed
git clean -n

# Remove untracked files and directories
git clean -fd
```
`git clean -fd` permanently removes untracked files and directories. Review the preview first.


## backtrack commands
### git restore
Default: copy index to working tree
```
# Index → working tree

	git restore <path>

# HEAD → index

	git restore --staged <path>

# HEAD → index and working tree

	git restore --staged --worktree <path>

# Commit → working tree

	git restore --source=<commit> <path>

# Commit → index and working tree

	git restore --source=<commit> --staged --worktree <path>
```
	
### git reset
Default: copy HEAD to index
```
# Copy HEAD → index; working tree unchanged

	git reset

# Copy HEAD → index for selected path (unstage); working tree unchanged

	git reset <path>

# Move HEAD → commit; index and working tree unchanged

	git reset --soft <commit>

# Move HEAD → commit and reset index; working tree unchanged

	git reset <commit>

# Move HEAD → commit and reset index and working tree

	git reset --hard <commit>

# Copy commit → index for selected path; working tree unchanged

	git reset <commit> -- <path>      # '--': end-of-options marker
```

## branches and teamwork

Workflow
1. Make a branch to commit subtask-changes without disturbing the "teamwork" on the main branch.
2. Commit (tested) changes.
3. Open a pull request.
4. Review the pull request.
5. Merge the branch with main when the subtask is finished.
6. Delete the branch.

### git branch
```
# Show current branch

	git branch

# Show local and remote-tracking branches

	git branch -a

# Create a branch

	git branch NEW_BRANCH

# Create and switch to a branch

	git switch -c NEW_BRANCH
	# Older equivalent:
	git checkout -b NEW_BRANCH

# Switch to an existing branch

	git switch BRANCH
	# Older equivalent:
	git checkout BRANCH

# Merge branch to main

	# add and commit changes on BRANCH
	git switch main
	git merge BRANCH

# Merge conflict

A file contains a changed line on BRANCH and on main

	<<<<<<< HEAD
	# this is a PRO file on branch "main"
	=======
	# this is a MED file on branch "fences"
	>>>>>>> fencing

# Delete branch

	git branch -d BRANCH
```

Prefer `git switch` for branch operations. `git checkout` is still supported and appears in older guides, but it can also restore files; use `git restore` for that purpose.

## tags
```
# List tags
git tag

# Create a tag for the current commit
git tag <name>

# Show a tag and its commit
git show <name>
```
