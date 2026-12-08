# Legal Movie Metadata Site - 5000 Movies (HTML & JS)

## ✅ Project Started - Dreamy Theme Implementation

### Current Status
- **Sidebar Navigation**: Built with dreamy aesthetic
- **Movie Grid**: Ready for data population
- **API Integration**: TMDB ready (replace API key)
- **Theme Toggle**: Dark/Light mode support
- **Modal System**: Movie detail modal functional

### Project Structure
```
movie-site/
├── index.html           # Home page with sidebar & movie grid
├── css/style.css        # Dreamy theme styles
├── js/app.js            # TMDB API + rendering logic
├── data/                # Will contain movies.json (5000 movies)
├── assets/
│   └── placeholder.jpg  # Default movie poster image
└── plan.md              # This project plan
```

### Dreamy Theme Features
- ✅ Dark gradient background (#0a0a0f → #12121a)
- ✅ Accent purple (#6c5ce7) and teal (#00d4aa)
- ✅ Soft glowing effects and shadows
- ✅ Responsive sidebar (collapsible on mobile)
- ✅ Smooth theme toggle (moon/sun)
- ✅ Movie cards with hover animations
- ✅ Modals with detailed information

### TMDB API Integration
Replace `YOUR_TMDB_API_KEY_HERE` in `js/app.js` with your free TMDB API key:
- Get key at: https://www.themoviedb.org/settings/api
- Free tier: 10,000 requests/day
- Endpoints used: popular, details, search, discover

### 5000 Movies Data Collection
**Phase 4 in plan.md**: Run the seeder to fetch 5000 movies:
```javascript
// In browser console or run seeder script:
// Fetch ~250 pages of popular movies (20 per page = 5000)
// Save as data/movies.json
```

### Key Files & Their Purposes

#### index.html
- Sidebar navigation (Home, Genres, Search, Favorites)
- Top bar with search box and theme toggle
- Movies grid area
- Movie detail modal

#### css/style.css
- Dreamy color palette (deep purples, cyans)
- Sidebar with animated hover states
- Movie card grid layout
- Modal styling
- Responsive design (mobile-first)

#### js/app.js
- TMDB API functions (fetch, search, discover)
- Movie rendering logic
- Search with debounce
- Theme toggle handling
- Modal open/close
- Infinite scroll pagination

### Next Steps

1. **Get TMDB API Key** (critical first step)
   - Register at TMDB
   - Add key to js/app.js
   - Run: `await fetchPopularMovies(1)` in console

2. **Fetch 5000 Movies**
   - Run seeder or use the fetch function
   - Save results as data/movies.json
   - Approximately 250 API pages

3. **Test the Platform**
   - Open index.html in browser
   - Search movies
   - Click on cards for details
   - Toggle dark/light theme

4. **Enhancements (Optional)**
   - Add genre filtering
   - Implement year/rating filters
   - Add localStorage caching
   - Deploy to Vercel/Netlify

### Quick Start Commands

```bash
# 1. Get TMDB API key from https://www.themoviedb.org/settings/api
# 2. Replace in js/app.js: const TMDB_API_KEY = 'YOUR_KEY_HERE';

# 3. Open in browser:
open index.html

# 4. In browser console, fetch movies:
await fetchPopularMovies(1)  // from js/app.js

# 5. Or run this to get 5000 movies:
for (let page = 1; page <= 250; page++) {
  const movies = await fetchPopularMovies(page);
  // Save to data/movies.json
}
```

### Expected Timeline
- **Already Started**: UI & structure complete
- **API Key + Data**: 1-2 days
- **Full Functionality**: 1 week
- **Polish & Deploy**: 2-3 days

### Legal & Compliance
- ✅ Using TMDB API within terms of service
- ✅ Only metadata stored (no copyrighted content)
- ✅ API key kept in client-side code (consider proxy for production)
- ✅ Proper attribution to TMDB recommended