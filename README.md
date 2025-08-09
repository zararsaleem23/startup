# NeuronSpring Coming Soon Page

A professional, animated coming soon page for neuronspring.tech featuring modern web technologies and stunning visual effects.

## Features

- 🎨 **Modern Design**: Professional dark theme with neural network aesthetics
- ⚡ **Smooth Animations**: CSS animations with parallax effects and particle system
- 📱 **Responsive**: Fully responsive design that works on all devices
- ♿ **Accessible**: WCAG compliant with keyboard navigation and screen reader support
- 🚀 **Performance Optimized**: Lazy loading, caching, and optimized animations
- 📧 **Email Signup**: Functional email subscription form with validation
- ⏰ **Live Countdown**: Dynamic countdown timer to launch date
- 🎭 **Interactive Elements**: Hover effects, mouse tracking, and dynamic particles

## Technologies Used

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Advanced animations, gradients, and responsive design
- **JavaScript ES6+**: Modern JavaScript with async/await and modules
- **Progressive Web App**: Service worker for offline capabilities
- **Google Fonts**: Orbitron and Roboto font families

## File Structure

```
neuronspring-coming-soon/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
├── sw.js              # Service worker for PWA
└── README.md          # This file
```

## Setup Instructions

1. **Download/Clone** the files to your web server
2. **Upload** all files to your web hosting service
3. **Configure Domain**: Point neuronspring.tech to your hosting
4. **Test**: Open the website in a browser to verify everything works

### Local Development

To test locally:

1. Open a terminal in the project directory
2. Start a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (if you have live-server installed)
   npx live-server
   
   # Using PHP
   php -S localhost:8000
   ```
3. Open http://localhost:8000 in your browser

## Customization

### Changing the Launch Date
Edit the countdown timer in `script.js`:
```javascript
// Set the launch date - currently set to 30 days from now
const launchDate = new Date();
launchDate.setDate(launchDate.getDate() + 30); // Change this number
```

### Updating Content
- **Title**: Edit the hero title in `index.html`
- **Description**: Update the hero description
- **Features**: Modify the feature cards content
- **Colors**: Adjust CSS custom properties in `styles.css`

### Email Integration
To connect the email form to a real service:
1. Replace the `simulateApiCall` function in `script.js`
2. Add your email service API endpoint
3. Update the form handling logic

## Browser Support

- ✅ Chrome 60+
- ✅ Firefox 60+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Features

- **Lazy Loading**: Animations triggered on scroll
- **Optimized Assets**: Compressed CSS and minified JavaScript ready
- **Caching**: Service worker caches resources for offline access
- **Reduced Motion**: Respects user's motion preferences
- **Hardware Detection**: Reduces animations on low-end devices

## SEO Optimized

- Meta tags for search engines
- Open Graph tags for social sharing
- Semantic HTML structure
- Fast loading times
- Mobile-friendly design

## Security Features

- Content Security Policy ready
- No external dependencies (except Google Fonts)
- XSS protection
- Secure form handling

## Deployment Options

### Traditional Web Hosting
Upload files via FTP/SFTP to any web hosting service.

### Netlify (Recommended)
1. Connect your Git repository
2. Deploy automatically on push
3. Custom domain configuration included

### Vercel
1. Import from Git repository
2. Zero configuration deployment
3. Automatic HTTPS

### GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in settings
3. Custom domain setup available

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or customization help, please contact the development team.

---

**NeuronSpring** - The Future of Neural Intelligence
