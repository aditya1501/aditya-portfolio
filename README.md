# Aditya Rao - 3D Portfolio

A modern, interactive 3D portfolio website built with Three.js showcasing software engineering skills and experience.

## Features

- **Interactive 3D Animations**: Multiple Three.js scenes with floating geometric shapes, particle systems, and animated skill nodes
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Smooth Animations**: CSS and JavaScript animations with scroll-triggered effects
- **Modern UI/UX**: Clean, professional design with gradient effects and glassmorphism
- **Performance Optimized**: Efficient 3D rendering and optimized assets

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **3D Graphics**: Three.js
- **Styling**: Custom CSS with CSS Grid and Flexbox
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)

## Local Development

1. Clone or download the portfolio files
2. Open `index.html` in a modern web browser
3. For development with live reload, use a local server:

```bash
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed)
npx serve .

# Using PHP (if installed)
php -S localhost:8000
```

## Free Hosting Options

### 1. Netlify (Recommended)
**Best for**: Easy deployment with continuous integration

**Steps:**
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub/GitLab/Bitbucket or email
3. Drag and drop your portfolio folder to Netlify
4. Your site will be live instantly with a custom URL
5. Optional: Connect a custom domain

**Pros:**
- Instant deployment
- Free SSL certificate
- Custom domains
- Form handling
- Continuous deployment from Git

### 2. Vercel
**Best for**: Developers familiar with Git workflows

**Steps:**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub/GitLab/Bitbucket
3. Import your repository or upload files
4. Deploy with one click

**Pros:**
- Excellent performance
- Global CDN
- Git integration
- Analytics

### 3. GitHub Pages
**Best for**: If you're already using GitHub

**Steps:**
1. Create a GitHub repository
2. Upload your portfolio files
3. Go to repository Settings > Pages
4. Select source branch (usually `main`)
5. Your site will be available at `username.github.io/repository-name`

**Pros:**
- Free with GitHub account
- Version control
- Custom domains supported

### 4. Firebase Hosting
**Best for**: Google ecosystem integration

**Steps:**
1. Go to [firebase.google.com](https://firebase.google.com)
2. Create a new project
3. Install Firebase CLI: `npm install -g firebase-tools`
4. Run `firebase init hosting` in your project folder
5. Deploy with `firebase deploy`

**Pros:**
- Google's infrastructure
- Fast global CDN
- Easy SSL setup

### 5. Surge.sh
**Best for**: Quick command-line deployment

**Steps:**
1. Install Surge: `npm install -g surge`
2. Navigate to your portfolio folder
3. Run `surge`
4. Follow the prompts

**Pros:**
- Super simple CLI deployment
- Custom domains
- Fast deployment

## Customization Guide

### Update Personal Information
1. **Contact Details**: Edit the contact information in `index.html`
2. **Social Links**: Update LinkedIn, GitHub, and email links
3. **Resume Content**: Modify work experience, skills, and education sections

### Modify 3D Scenes
1. **Colors**: Change color schemes in `script.js` (look for hex color codes)
2. **Shapes**: Modify geometries in the `initHeroScene()` function
3. **Animation Speed**: Adjust rotation and floating speeds in animation functions

### Styling Changes
1. **Colors**: Update CSS custom properties in `styles.css`
2. **Fonts**: Change font families in the CSS file
3. **Layout**: Modify grid layouts and spacing

### Add New Sections
1. Add HTML structure in `index.html`
2. Add corresponding styles in `styles.css`
3. Update navigation menu if needed

## Performance Tips

1. **Optimize Images**: Use WebP format for better compression
2. **Minify Files**: Use tools like UglifyJS for JavaScript and cssnano for CSS
3. **CDN**: Use CDN links for external libraries (already implemented)
4. **Lazy Loading**: Implement lazy loading for images if adding more content

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## File Structure

```
aditya-portfolio/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript and Three.js code
└── README.md           # This file
```

## Troubleshooting

### 3D Scenes Not Loading
- Ensure you have a stable internet connection (Three.js loads from CDN)
- Check browser console for JavaScript errors
- Try opening in an incognito/private window

### Mobile Performance Issues
- The 3D animations are optimized but may be intensive on older mobile devices
- Consider reducing particle counts in `script.js` for better mobile performance

### CORS Issues
- If running locally, use a local server instead of opening the HTML file directly
- This is required for proper Three.js functionality

## License

This portfolio template is open source and available under the MIT License.

## Contact

- **Email**: adityarao1501@gmail.com
- **Phone**: +91 708 048 0681
- **Location**: Bangalore, India

---

**Happy Coding!** 🚀
