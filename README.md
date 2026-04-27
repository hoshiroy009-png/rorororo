# 🎌 AnimeVerse - 3D Anime & Donghua Website

A stunning, interactive 3D animation website showcasing anime and donghua (Chinese animations) with beautiful visual effects.

## 🌟 Features

- **3D Landing Page**: Eye-catching 3D animated geometric shapes using Three.js
- **Smooth Animations**: Multiple animated 3D objects with dynamic lighting
- **Showcase Page**: Grid-based display of anime and donghua series
- **Filter System**: Filter content by "All", "Anime", or "Donghua"
- **Responsive Design**: Fully responsive for mobile, tablet, and desktop
- **Interactive Cards**: Hover effects with 3D perspective transforms
- **Smooth Navigation**: Smooth scroll behavior and transitions
- **Modern UI**: Gradient colors, glassmorphism effects, and vibrant design

## 📁 Project Structure

```
rororororo/
├── index.html          # Main landing page with 3D animation
├── showcase.html       # Anime/Donghua showcase page
├── styles.css          # Global styling (CSS)
├── app.js              # 3D animation script (uses Three.js)
├── showcase.js         # Showcase page functionality
└── README.md           # This file
```

## 🚀 How to Use

1. **Open the website**: Simply open `index.html` in your web browser
2. **Navigate**: Use the navbar to switch between Home and Showcase pages
3. **Filter Content**: On the Showcase page, click filter buttons to view Anime or Donghua
4. **Responsive**: The website works seamlessly on all devices

## 🎨 Customization Guide

### Adding More Anime/Donghua

Edit `showcase.html` and add new card elements in the `.anime-grid` section:

```html
<div class="anime-card" data-category="anime">
    <div class="card-image">
        <img src="YOUR_IMAGE_URL" alt="Title">
    </div>
    <div class="card-content">
        <h3>Title Here</h3>
        <p class="rating">⭐ 8.5/10</p>
        <p>Description here</p>
    </div>
</div>
```

### Changing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #8b5cf6;      /* Purple */
    --secondary-color: #ec4899;    /* Pink */
    --accent-color: #06b6d4;       /* Cyan */
    /* ... other colors ... */
}
```

### Modifying 3D Animation

Edit `app.js` to:
- Change the number of 3D objects: Line 74 (change the loop count)
- Adjust rotation speed: Modify `rotationSpeed` values
- Change shape types: Modify geometries array (lines 50-55)
- Adjust lighting: Modify the light positions and colors

### Adding Real Images

Replace placeholder images with your own:
1. Create an `assets/images/` folder
2. Add your anime poster images there
3. Update the `src` attribute in `showcase.html`

## 🔧 Technologies Used

- **HTML5**: Structure and semantic markup
- **CSS3**: Modern styling with gradients and animations
- **JavaScript (Vanilla)**: Interactive functionality
- **Three.js**: 3D graphics and animations
- **Responsive Design**: Mobile-first approach

## 📱 Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support

## 💡 Tips for Enhancement

1. **Add More 3D Shapes**: Edit `geometries` array in `app.js`
2. **Implement Backend**: Add a Node.js/Express backend to store anime data
3. **Add Search Feature**: Implement search functionality in showcase
4. **Video Trailers**: Add anime trailer videos in card modals
5. **User Reviews**: Add rating and review system
6. **Dark/Light Mode**: Toggle between themes
7. **API Integration**: Connect to anime APIs like AniList or MyAnimeList
8. **Admin Panel**: Create admin panel to manage content

## 🎯 Future Enhancements

- [ ] User authentication system
- [ ] Watchlist/favorites feature
- [ ] Anime details modal
- [ ] Video player integration
- [ ] User comments section
- [ ] Recommendation algorithm
- [ ] Mobile app version
- [ ] Progressive Web App (PWA)

## 📧 Support

For questions or suggestions, feel free to modify and extend this project!

---

**Made with ❤️ for anime lovers** 🎌✨

Version 1.0 | 2026
