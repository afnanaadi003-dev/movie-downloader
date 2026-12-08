# MovieVerse - Deployment Guide

## 🚀 Quick Start (Local Preview)

### Option 1: Direct File Opening
1. Navigate to the project folder
2. Double-click `index.html`
3. Opens in default browser

### Option 2: Local Server (Recommended)
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```
Then visit: http://localhost:8000

---

## 🔑 TMDB API Key Setup (Required for Live Data)

1. Visit: https://www.themoviedb.org/settings/api
2. Register for a free account
3. Request API key (instant approval)
4. Replace in `js/app.js`:
   ```javascript
   const TMDB_API_KEY = 'YOUR_ACTUAL_API_KEY_HERE';
   ```

---

## 🌐 Deploy to Live URL (Free Options)

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts, your site will be live at: https://yourproject.vercel.app
```

### Deploy to Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod

# Your site will be live at: https://yourproject.netlify.app
```

### Deploy to GitHub Pages
1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select branch (main) and folder (/root)
4. Your site will be live at: https://username.github.io/repo-name

---

## 📊 Fetch 5000 Movies (Optional)

### Method 1: Browser Console
1. Open index.html in browser
2. Open Developer Console (F12)
3. Run:
```javascript
// Fetch and save all 5000 movies
async function getAllMovies() {
  let allMovies = [];
  for (let page = 1; page <= 250; page++) {
    const movies = await fetchPopularMovies(page);
    allMovies = allMovies.concat(movies);
    console.log(`Fetched page ${page}, total: ${allMovies.length}`);
    await new Promise(r => setTimeout(r, 250)); // Rate limit
  }
  console.log(JSON.stringify(allMovies, null, 2));
  // Copy this output to data/movies.json
}
getAllMovies();
```

### Method 2: Use Node.js Script
Create `fetch-movies.js`:
```javascript
const fs = require('fs');
const fetch = require('node-fetch');

const API_KEY = 'YOUR_API_KEY';
const allMovies = [];

async function fetchAll() {
  for (let page = 1; page <= 250; page++) {
    const res = await fetch(`https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=${API_KEY}`);
    const data = await res.json();
    allMovies.push(...data.results);
    console.log(`Page ${page}: ${allMovies.length} movies`);
    await new Promise(r => setTimeout(r, 250));
  }
  fs.writeFileSync('data/movies.json', JSON.stringify(allMovies, null, 2));
  console.log('Saved 5000 movies!');
}

fetchAll();
```

---

## 🎨 Theme Customization

### Change Colors
Edit `css/style.css` `:root` variables:
```css
--accent-primary: #6c5ce7;  /* Purple accent */
--accent-secondary: #00d4aa; /* Teal accent */
--bg-dark: #0a0a0f;         /* Background */
```

### Add New Features
1. **Genre Filtering**: Create `genre.html` with genre grid
2. **Search Page**: Create `search.html` for results
3. **Movie Details**: Already built in modal

---

## 🔧 Troubleshooting

### Movies Not Loading?
- Check browser console (F12) for errors
- Verify TMDB API key is correct
- Check network tab for API calls
- Ensure no CORS issues (use local server)

### Images Not Showing?
- TMDB image paths may be null
- Placeholder image will show as fallback
- Check `assets/placeholder.jpg` exists

### Theme Not Working?
- Clear localStorage: `localStorage.clear()`
- Hard refresh: Ctrl+Shift+R
- Check console for JS errors

---

## 📱 Mobile Testing
- Open DevTools (F12)
- Toggle device toolbar
- Test responsive sidebar
- Verify touch interactions

---

## ✅ Production Checklist

- [ ] Replace TMDB API key
- [ ] Test on multiple browsers
- [ ] Verify mobile responsiveness
- [ ] Add proper favicon
- [ ] Set up custom domain (optional)
- [ ] Add analytics (optional)
- [ ] Enable HTTPS (automatic with Vercel/Netlify)

---

## 📞 Support

For issues:
1. Check browser console for errors
2. Verify API key validity
3. Test with local server
4. Check TMDB API status

Your MovieVerse platform is ready! 🎬