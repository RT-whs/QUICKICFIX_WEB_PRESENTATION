# Quick IC Fix - Presentation Website

Professional presentation website for Quick IC Fix Technologies announcing our relocation to a new, more accessible location.

## 🚀 Features

- **Responsive design** - Works perfectly on all devices (desktop, tablet, mobile)
- **Professional letterhead** - Based on official company branding
- **Moving announcement** - New address and contact information
- **GitHub Pages ready** - Easy deployment
- **Svelte-ready** - Structured for future migration to Svelte

## 📁 Project Structure

```
.
├── index.html              # Main HTML page
├── css/
│   └── style.css          # All styles (responsive)
├── js/
│   └── script.js          # JavaScript for animations and interactivity
├── assets/                # Logo and images
│   └── 446328444_*.jpg    # Company logo
├── _config.yml            # GitHub Pages configuration
├── .gitignore             # Git ignore rules
├── GITHUB_PAGES_SETUP.md  # Deployment instructions
└── README.md              # This file
```

## 🎨 Company Identity

- **Company Name:** QUICKICFIX TECHNOLOGIES PRIVATE LIMITED
- **Tagline:** "we understand your mobile"
- **Current Location:** No 12-1st Floor, Athipattan Street, Mount Road, Chennai – 600002
- **Phone:** 99626 26222
- **New Location (Moving to):** No. 12, Lakshmi Complex, First Floor, Athipattan Street, Mount Road, Chennai – 600002
- **GSTIN:** 33AABCQ3361N1ZB
- **CIN:** U62099TN2026PTC198755

## 🌐 GitHub Pages - Deployment

### Automatic Deployment

1. **Push to GitHub** - Upload all files to repository
2. **Enable GitHub Pages** in Settings → Pages → Source: main branch
3. **Website will be live** at `https://your-username.github.io/QUICKICFIX_WEB_PRESENTATION`

### Custom Domain (Optional)

If you have your own domain:
1. Set DNS CNAME to `your-username.github.io`
2. Update in `_config.yml`:
   ```yaml
   baseurl: ""
   url: "https://your-domain.com"
   ```

## 🎯 Future Svelte Migration

The website is structured for easy migration to Svelte. Data is available in the `window.quickICFixApp` object in `js/script.js`:

```javascript
window.quickICFixApp = {
    company: 'QUICKICFIX TECHNOLOGIES PRIVATE LIMITED',
    newAddress: { ... },
    contact: { ... },
    tagline: 'we understand your mobile'
}
```

## 📝 Editing Content

### Change text
Edit content in `index.html`

### Change styles
All CSS styles are in `css/style.css`

### Add images/logo
1. Place images in `assets/` folder
2. Update paths in `index.html`

## 🛠 Local Development

To see changes locally:
1. Open `index.html` directly in browser
2. Or use a local server:
   ```bash
   python -m http.server 8000
   # Or with Node.js
   npx http-server
   ```

## 📱 Responsive Breakpoints

- **Desktop:** 1200px+
- **Tablet:** 768px - 1199px
- **Mobile:** up to 767px
- **Small Mobile:** up to 480px

## 🎓 Notes

- Pure vanilla HTML/CSS/JS - no external frameworks
- Optimized for GitHub Pages (static site)
- CSS is modular and ready for Svelte componentization
- All animations are smooth and performant

## 📄 License

Internal project of Quick IC Fix Technologies

---

**Version:** 1.0.0  
**Last Updated:** 2026-12-27
