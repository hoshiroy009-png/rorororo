# 🚀 Quick Start Guide - AnimeVerse

## Option 1: Run Directly in Browser (Easiest)
1. Navigate to the project folder
2. Right-click on `index.html`
3. Click "Open with" → Choose your browser
4. Done! The website is now running

## Option 2: Use Python HTTP Server
**Requires**: Python 3 (usually pre-installed on Windows, Mac, Linux)

### Steps:
1. Open Terminal/Command Prompt
2. Navigate to the project folder:
   ```bash
   cd path\to\rororororo
   ```
3. Run Python server:
   ```bash
   python -m http.server 8000
   ```
4. Open your browser and go to: `http://localhost:8000`
5. Press `Ctrl+C` to stop the server

## Option 3: Use Node.js Server
**Requires**: Node.js installed

### Steps:
1. Open Terminal/Command Prompt
2. Navigate to the project folder:
   ```bash
   cd path\to\rororororo
   ```
3. Run the Node server:
   ```bash
   node server.js
   ```
4. Open your browser and go to: `http://localhost:3000`
5. Press `Ctrl+C` to stop the server

## Option 4: Use VS Code Live Server (Recommended for Development)
**Requires**: VS Code and Live Server extension

### Steps:
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Website opens automatically in your browser
5. Any changes you make will auto-reload

## Troubleshooting

### 3D Animation not showing?
- Make sure you have JavaScript enabled
- Try a different browser (Chrome recommended)
- Check browser console for errors (F12)

### Images not loading?
- The website uses placeholder images
- Replace them with your own anime posters in `showcase.html`

### Port already in use?
- Change the port number in the command:
  ```bash
  python -m http.server 8080  # Uses port 8080 instead
  ```

## File Structure
```
index.html      → Main landing page with 3D animation
showcase.html   → Anime/Donghua showcase page
styles.css      → All styling and animations
app.js          → 3D animation logic
showcase.js     → Showcase page interactivity
server.js       → Optional Node.js server
package.json    → Project metadata
README.md       → Full documentation
```

## Key Features to Explore
✨ **Landing Page**:
- 3D animated geometric shapes
- Smooth lighting and effects
- Animated "Explore Now" button

🎬 **Showcase Page**:
- Filter by category (All/Anime/Donghua)
- Hover effects with 3D perspective
- Smooth animations on load

## Next Steps
1. Customize colors in `styles.css` (CSS variables at top)
2. Add your own anime images in `showcase.html`
3. Modify 3D shapes in `app.js`
4. Deploy to hosting service (Netlify, Vercel, GitHub Pages)

## Need Help?
- Check `README.md` for detailed documentation
- Review the code comments
- Check browser console (F12) for error messages

---

**Happy exploring!** 🎌✨
