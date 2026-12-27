# GitHub Pages Deployment - Setup Guide

## 1️⃣ Prepare GitHub Repository

### If you don't have a repository yet:

```bash
# Navigate to project folder
cd "F:\Personal\Indie\FirmaQuickIcFix\It\quickicfix web\QUICKICFIX_WEB_PRESENTATION"

# Initialize Git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Quick IC Fix presentation website"

# Add remote repository (replace YOUR-USERNAME and REPO-NAME)
git remote add origin https://github.com/YOUR-USERNAME/QUICKICFIX_WEB_PRESENTATION.git

# Push to GitHub (use main branch)
git branch -M main
git push -u origin main
```

## 2️⃣ Enable GitHub Pages in Settings

1. Go to GitHub.com → Your Repository
2. Click **Settings** (gear icon)
3. In left menu find **Pages**
4. Under **Source** select:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click **Save**

## 3️⃣ Wait for Deployment

- GitHub will automatically build and deploy your site
- Message "Your site is ready to be published" will change to "Your site is live at..."
- **Website URL:** `https://YOUR-USERNAME.github.io/QUICKICFIX_WEB_PRESENTATION`

## 🌐 Custom Domain (Optional)

If you have your own domain (e.g., `www.quickicfix.com`):

### In GitHub Pages settings:
1. Under **Custom domain** enter: `www.quickicfix.com` (or `quickicfix.com`)
2. Click **Save**
3. GitHub will create a `CNAME` file

### In your domain's DNS settings:
Add CNAME record:
```
Name: www (or @)
Type: CNAME
Value: YOUR-USERNAME.github.io
TTL: 3600
```

Or if you want root domain alias, use A records:
```
GitHub Pages IP addresses: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
```

## 🚀 Future Updates

Every time you make changes:

```bash
# Add files
git add .

# Commit
git commit -m "Description of changes"

# Push to GitHub
git push
```

GitHub Pages updates automatically! 🎉

## 🔄 Svelte Migration - Readiness

The website is already structured for Svelte migration:
- CSS is modular and easily splits into components
- Data is in `window.quickICFixApp` object
- HTML structure is semantic and componentizable

---

**Need help?**
- GitHub Pages docs: https://docs.github.com/en/pages
- Svelte guide: https://svelte.dev
