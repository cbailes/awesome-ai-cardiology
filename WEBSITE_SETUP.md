# Website Setup Guide

This guide will help you deploy the awesome-ai-cardiology website using GitHub Pages.

## Quick Start

The website is already built and ready to deploy! All files are in the `docs/` folder.

## Step 1: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** (top right)
3. Scroll down to **Pages** (left sidebar)
4. Under "Build and deployment":
   - Source: Select **Deploy from a branch**
   - Branch: Select **main** (or your default branch)
   - Folder: Select **/docs**
5. Click **Save**

## Step 2: Wait for Deployment

- GitHub will automatically build and deploy your site
- This usually takes 1-3 minutes
- You'll see a success message with your site URL

## Step 3: Access Your Website

Your website will be available at:
```
https://[your-username].github.io/awesome-ai-cardiology/
```

For example:
```
https://habibmrad.github.io/awesome-ai-cardiology/
```

## Features

### 🔍 Search Functionality
- Real-time search across all content
- Highlights matching terms
- Searches papers, repositories, datasets, and more

### 🏷️ Category Filters
- Filter by: All, Code, Datasets, Papers, Challenges
- Paper-specific filters: Diagnostics, Prediction, Prognostics, Treatment

### 📱 Responsive Design
- Works on desktop, tablet, and mobile
- Optimized for all screen sizes

### ⚡ Performance
- Pure HTML/CSS/JavaScript
- No build process required
- Fast loading times

## Local Testing

To test the website locally before deploying:

### Option 1: Python (Recommended)
```bash
cd docs
python -m http.server 8000
```
Then visit: http://localhost:8000

### Option 2: Node.js
```bash
cd docs
npx serve
```

### Option 3: PHP
```bash
cd docs
php -S localhost:8000
```

### Option 4: Direct File Access
Simply open `docs/index.html` in your web browser (some features may not work due to CORS)

## Customization

### Update Content

Edit `docs/data.js` to add or modify:
- Repositories
- Datasets
- Papers
- Tutorials
- Challenges
- News articles

Example:
```javascript
repositories: [
    {
        name: "your-username/your-repo",
        url: "https://github.com/your-username/your-repo",
        description: "Description of your project",
        paper: "link-to-paper" // optional
    },
    // ... more repositories
]
```

### Change Colors

Edit the CSS variables in `docs/styles.css`:
```css
:root {
    --primary-color: #e63946;      /* Main accent color */
    --secondary-color: #457b9d;    /* Secondary accent */
    --dark-bg: #1d3557;            /* Dark backgrounds */
    /* ... more colors */
}
```

### Modify Layout

Edit `docs/index.html` to change the structure or add new sections.

Edit `docs/styles.css` to adjust spacing, fonts, and layout.

### Add Features

Edit `docs/app.js` to add new functionality like:
- Additional filters
- Sorting options
- Export features
- Analytics

## Troubleshooting

### Site Not Loading
- Wait 2-5 minutes after enabling GitHub Pages
- Check that the branch and folder settings are correct
- Ensure the repository is public (or you have GitHub Pro for private repos)

### CSS/JS Not Loading
- Check browser console for errors (F12)
- Verify file paths are correct
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)

### Search Not Working
- Ensure JavaScript is enabled in your browser
- Check browser console for errors
- Verify `data.js` has valid JavaScript syntax

### Links Not Working
- Check that URLs in `data.js` are correct and properly formatted
- Ensure external links have `http://` or `https://`

## File Structure

```
docs/
├── index.html      # Main HTML structure
├── styles.css      # All styling
├── data.js         # Content data
├── app.js          # Interactive features
├── .nojekyll       # GitHub Pages config
└── README.md       # Documentation
```

## Updates and Maintenance

To update the website:

1. Edit the relevant files in `docs/`
2. Commit and push to GitHub
3. GitHub Pages will automatically redeploy (1-3 minutes)

Example workflow:
```bash
# Add new content to docs/data.js
git add docs/data.js
git commit -m "Add new research papers"
git push

# Wait for automatic deployment
```

## Custom Domain (Optional)

To use a custom domain:

1. Add a file named `CNAME` in the `docs/` folder
2. Add your domain name to the file (e.g., `cardiology-ai.com`)
3. Configure DNS settings with your domain provider
4. Point your domain to GitHub Pages IP addresses

See [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) for details.

## License

The website respects the same license as the repository content:
- MIT License
- Creative Commons CC-BY International Public License

## Support

For issues or questions:
- Open an issue on GitHub
- Check the [GitHub Pages documentation](https://docs.github.com/en/pages)
- Review the [docs/README.md](docs/README.md) file

## Credits

- **Original Content**: Craig Bailes ([@cbailes](https://github.com/cbailes)) © 2019
- **Repository**: [HabibMrad/awesome-ai-cardiology](https://github.com/HabibMrad/awesome-ai-cardiology)
- **Website**: Created for the cardiology AI research community

---

🎉 **That's it!** Your website should now be live and accessible to the world.
