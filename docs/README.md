# Awesome AI Cardiology Website

This is a modern, searchable website for the [awesome-ai-cardiology](https://github.com/HabibMrad/awesome-ai-cardiology) repository.

## Features

- 🔍 **Real-time Search**: Search across all repositories, papers, datasets, and resources
- 🏷️ **Category Filtering**: Filter content by type (Code, Datasets, Papers, Challenges)
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Clean, professional design optimized for reading and navigation
- ⚡ **Fast & Lightweight**: Pure HTML/CSS/JavaScript - no build tools required
- 🔗 **Direct Links**: All resources link directly to their original sources

## Deployment

### GitHub Pages

1. Push this `docs` folder to your repository
2. Go to repository Settings → Pages
3. Select "Deploy from a branch"
4. Choose the `main` branch and `/docs` folder
5. Click Save

Your site will be available at: `https://[username].github.io/awesome-ai-cardiology/`

### Local Development

Simply open `index.html` in your web browser:

```bash
cd docs
open index.html  # macOS
# or
xdg-open index.html  # Linux
# or
start index.html  # Windows
```

For a local server (recommended):

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (with npx)
npx serve

# PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## Structure

```
docs/
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive design
├── data.js         # Structured data from README
├── app.js          # Interactive functionality
└── README.md       # This file
```

## Customization

### Adding New Content

Edit `data.js` to add new:
- Repositories
- Datasets
- Papers
- Challenges
- News articles
- Research teams

### Styling

Modify `styles.css` to change:
- Colors (CSS variables in `:root`)
- Layout
- Typography
- Responsive breakpoints

### Functionality

Update `app.js` to modify:
- Search behavior
- Filtering logic
- Rendering functions

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## License

Same as the parent repository: MIT / CC-BY International Public License

## Credits

- **Original Content**: Craig Bailes ([@cbailes](https://github.com/cbailes)) © 2019
- **Repository**: [HabibMrad/awesome-ai-cardiology](https://github.com/HabibMrad/awesome-ai-cardiology)
- **Website**: Built with ❤️ for the cardiology AI research community
