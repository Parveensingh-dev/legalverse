# Push to GitHub - Instructions

## Repository URL
https://github.com/Parveensingh-dev/legalverse.git

## Method 1: Using Personal Access Token (Recommended)

### Step 1: Create Personal Access Token
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Name: `legalverse-push`
4. Select scope: ✅ **repo** (full control)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)

### Step 2: Push to GitHub
Run these commands:

```bash
cd "/Users/parveensingh/Desktop/Legal Services Website Frontend"

# Make sure remote is set
git remote set-url origin https://github.com/Parveensingh-dev/legalverse.git

# Push (when asked for password, paste the token)
git push -u origin main
```

**When prompted:**
- Username: `Parveensingh-dev`
- Password: **Paste your personal access token** (not your GitHub password)

---

## Method 2: Using SSH

### Step 1: Check if you have SSH key
```bash
ls -la ~/.ssh
```

### Step 2: If no SSH key, generate one
```bash
ssh-keygen -t ed25519 -C "your-email@example.com"
```

### Step 3: Add SSH key to GitHub
1. Copy your public key:
```bash
cat ~/.ssh/id_ed25519.pub
```

2. Go to: https://github.com/settings/keys
3. Click "New SSH key"
4. Paste the key and save

### Step 4: Push using SSH
```bash
cd "/Users/parveensingh/Desktop/Legal Services Website Frontend"
git remote set-url origin git@github.com:Parveensingh-dev/legalverse.git
git push -u origin main
```

---

## Method 3: Using GitHub CLI

If you have GitHub CLI installed:

```bash
gh auth login
cd "/Users/parveensingh/Desktop/Legal Services Website Frontend"
git push -u origin main
```

---

## Quick Check Commands

```bash
# Check remote
git remote -v

# Check branch
git branch

# Check status
git status

# View commits
git log --oneline
```

---

## Important Notes

- ✅ `.env` file is already in `.gitignore` (won't be pushed)
- ✅ `node_modules` is in `.gitignore` (won't be pushed)
- ⚠️ Never commit sensitive credentials
- ⚠️ Personal access tokens expire - you may need to create new ones

---

## After Pushing

Your code will be available at:
https://github.com/Parveensingh-dev/legalverse

