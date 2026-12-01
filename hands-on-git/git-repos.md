
# Repos

## init
### init repo

	git init

### ignore files
Add a `.gitignore` file at the repository root and list file or directory patterns to exclude from Git, for example:

```gitignore
# Ignore generated files
build/
*.log

# Ignore local environment settings
.env
```

`.gitignore` does not affect files that are already tracked. To stop tracking a file while keeping it locally, remove it from the index:

```sh
git rm --cached <path>
```

## clone
### remote to local
	git clone git@github.com:path/to/repo.git [name of local repo]

### local to remote
	git init -b main
	git add .
	git commit -m "Initial commit"
	git remote add origin https://github.com/repo     # remote must exist and be empty
	git push -u origin main

## update
### update local
```sh
# Download new remote commits and remove references to deleted remote branches
git fetch --prune

# Merge the fetched remote branch into your current branch
git merge origin/<branch>

# Fetch remote commits, then merge the current branch's upstream into your branch
git pull

# Download remote changes, then replay your local commits on top
git pull --rebase
```

### update remote
	git push


## configure remote repo
### remote repo URL (authentication method)
Use the URL for ssh authentication

	git remote set-url origin git@github.com:OWNER/REPO.git

Check and confirm

	git remote -v
or

	git config --show-origin --get-regexp 'remote\..*\.url'


