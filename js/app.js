// Dreamy Movie Platform - JavaScript
// TMDB API Integration & Application Logic

// ============================================
// CONFIGURATION
// ============================================
const TMDB_API_KEY = '07d3eed61dd2ba208c9c062fa7415c0a';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

// Movie data storage
let allMovies = [];
let filteredMovies = [];
let currentPage = 1;
const moviesPerPage = 20;

// DOM Elements
const moviesGrid = document.getElementById('moviesGrid');
const searchInput = document.getElementById('searchInput');
const themeToggle = document.getElementById('themeToggle');
const moonIcon = document.getElementById('moonIcon');
const sunIcon = document.getElementById('sunIcon');
const sidebar = document.querySelector('.sidebar');
const mainContent = document.querySelector('.main-content');

// ============================================
// API FUNCTIONS
// ============================================

/**
 * Fetch popular movies from TMDB
 */
async function fetchPopularMovies(page = 1) {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/popular?page=${page}&api_key=${TMDB_API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch movies');
    }
    
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
}

/**
 * Fetch movie details by TMDB ID
 */
async function fetchMovieDetails(tmdbId) {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/${tmdbId}?api_key=${TMDB_API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch movie details');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
}

/**
 * Fetch genre list from TMDB
 */
async function fetchGenres() {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch genres');
    }
    
    const data = await response.json();
    return data.genres;
  } catch (error) {
    console.error('Error fetching genres:', error);
    return [];
  }
}

/**
 * Search movies by query
 */
async function searchMovies(query, page = 1) {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/search/movie?query=${encodeURIComponent(
        query
      )}&page=${page}&api_key=${TMDB_API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to search movies');
    }
    
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
}

/**
 * Discover movies with filters
 */
async function discoverMovies(filters = {}) {
  const params = new URLSearchParams();
  
  if (filters.genres) params.append('with_genres', filters.genres);
  if (filters.year) params.append('primary_release_year', filters.year);
  if (filters.rating) params.append('vote_average.gte', filters.rating);
  if (filters.sortBy) params.append('sort_by', filters.sortBy);
  if (filters.page) params.append('page', filters.page);
  
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/discover/movie?${params}&api_key=${TMDB_API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to discover movies');
    }
    
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error discovering movies:', error);
    return [];
  }
}

// ============================================
// RENDERING FUNCTIONS
// ============================================

/**
 * Render movie cards
 * @param {Array} movies - Array of movie objects
 * @param {boolean} isDetail - Whether to show detail view
 */
function renderMovies(movies, isDetail = false, genreMap = new Map()) {
  if (!movies || movies.length === 0) {
    moviesGrid.innerHTML = `
      <div class="loading-state">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
          <path d="M8 12l4 4L16 8" stroke-opacity="0.9" stroke-width="2"/>
        </svg>
        <p>No movies found</p>
      </div>
    `;
    return;
  }

  // Render genre names if genreMap available
  const getGenreNames = genreIds => {
    if (!genreMap || genreMap.size === 0) return 'Unknown';
    return genreIds.map(id => genreMap.get(id) || 'Unknown').join(', ');
  };

  moviesGrid.innerHTML = movies.map(movie => {
    const genreNames = getGenreNames(movie.genre_ids);
    return `
    <div class="movie-card" data-tmdb-id="${movie.id}">
      <img 
        class="movie-poster" 
        src="${TMDB_IMAGE_BASE}${movie.poster_path || 'assets/placeholder.jpg'}"
        alt="${movie.title}"
        loading="lazy"
        onerror="this.src='assets/placeholder.jpg'"
      >
      <div class="movie-info">
        <h3 class="movie-title" title="${movie.title}">${movie.title}</h3>
        <p class="movie-year">${movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</p>
        <div class="movie-rating">
          <span class="rating-score">${movie.vote_average || 'N/A'}</span>
          <span class="rating-count">(${movie.vote_count || 0})</span>
        </div>
        <p class="movie-genres" style="font-size: 0.65rem; color: var(--text-secondary); margin-top: 0.25rem;">${genreNames}</p>
      </div>
    </div>
  `;
  }).join('');

  // Add click handlers
  setupMovieClicks();
}

/**
 * Setup movie card click handlers
 */
function setupMovieClicks() {
  const movieCards = document.querySelectorAll('.movie-card');
  
  movieCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't navigate if clicking on rating or other elements
      if (e.target.classList.contains('rating-score') || 
          e.target.classList.contains('rating-count')) {
        return;
      }
      
      const tmdbId = card.dataset.tmdbId;
      openMovieModal(tmdbId);
    });
  });
}

/**
 * Open movie detail modal
 * @param {number} tmdbId - TMDB movie ID
 */
async function openMovieModal(tmdbId) {
  const details = await fetchMovieDetails(tmdbId);
  
  if (!details) return;
  
  // Get genres
  // Genre names are already rendered in the card grid
  // For modal, we fetch genres inline for details
  const genreNamesEl = document.getElementById('modalGenres');
  if (genreNamesEl) {
    genreNamesEl.textContent = 'Unknown';
  }

  // Build poster URL
  const posterPath = details.poster_path 
    ? `${TMDB_IMAGE_BASE}${details.poster_path}` 
    : 'assets/placeholder.jpg';
  
  // Build modal content
  const releaseDate = details.release_date 
    ? new Date(details.release_date).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long' 
      }) 
    : 'N/A';
  
  const runtime = details.runtime 
    ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m` 
    : 'N/A';
  
  document.getElementById('modalHeader').innerHTML = `
    <img class="modal-poster" src="${posterPath}" alt="${details.title}">
    <div>
      <h1 class="modal-title">${details.title}</h1>
      <p class="modal-year">${releaseDate}</p>
    </div>
  `;
  
  document.getElementById('modalBody').innerHTML = `
    <p class="modal-overview">${details.overview || 'No overview available.'}</p>
    <div class="modal-details">
      <div class="detail-item">
        <span class="detail-label">Genres</span>
        <span class="detail-value" id="modalGenres">${genreNames}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Runtime</span>
        <span class="detail-value">${runtime}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Rating</span>
        <span class="detail-value">${details.vote_average ? `${details.vote_average}/10` : 'N/A'}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Release Date</span>
        <span class="detail-value">${releaseDate}</span>
      </div>
    </div>
  `;
  
  document.getElementById('modalFooter').innerHTML = `
    <button class="theme-toggle" style="width: 100%; padding: 0.75rem; margin-top: 1rem;">
      Close
    </button>
  `;
  
  // Show modal
  const modal = document.getElementById('movieModal');
  modal.classList.add('active');
  
  // Close on background click
  modal.onclick = (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  };
}

// ============================================
// EVENT LISTENERS
// ============================================

/**
 * Search input handler
 */
function handleSearch() {
  let timeoutId;
  
  searchInput.addEventListener('input', () => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      const query = searchInput.value.trim();
      
      if (query.length < 2) {
        // Show popular movies if search is too short
        loadPopularMovies(currentPage);
        return;
      }
      
      // Search for movies
      searchMovies(query).then(results => {
        filteredMovies = results;
        currentPage = 1;
        renderMovies(filteredMovies);
      });
    }, 300); // Debounce
  });
}

/**
 * Theme toggle
 */
function handleThemeToggle() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  
  if (currentTheme === 'dark') {
    html.setAttribute('data-theme', 'light');
    moonIcon.style.display = 'none';
    sunIcon.style.display = 'block';
    localStorage.setItem('theme', 'light');
  } else {
    html.setAttribute('data-theme', 'dark');
    moonIcon.style.display = 'block';
    sunIcon.style.display = 'none';
    localStorage.setItem('theme', 'dark');
  }
}

/**
 * Sidebar toggle for mobile
 */
function handleSidebarToggle() {
  sidebar.classList.toggle('open');
  mainContent.classList.toggle('sidebar-open');
}

/* ============================================
   INITIALIZATION
   ============================================ */

document.addEventListener('DOMContentLoaded', async () => {
  // Check for saved theme preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    // Update moon/sun icons based on saved theme
    if (savedTheme === 'light') {
      moonIcon.style.display = 'none';
      sunIcon.style.display = 'block';
    } else {
      moonIcon.style.display = 'block';
      sunIcon.style.display = 'none';
    }
  } else {
    // Set default to dark theme
    document.documentElement.setAttribute('data-theme', 'dark');
    moonIcon.style.display = 'block';
    sunIcon.style.display = 'none';
  }
  
  // Theme toggle event
  themeToggle.addEventListener('click', handleThemeToggle);
  
  // Search handler
  handleSearch();
  
  // Initial load - fetch popular movies
  if (TMDB_API_KEY && TMDB_API_KEY !== 'YOUR_TMDB_API_KEY_HERE') {
    // Fetch genres first
    const genres = await fetchGenres();
    const genreMap = new Map(genres.map(g => [g.id, g.name]));
    
    const popularMovies = await fetchPopularMovies(1);
    allMovies = popularMovies;
    filteredMovies = popularMovies;
    renderMovies(filteredMovies, false, genreMap);
  } else {
    // Fallback: show placeholder movies
    showPlaceholderMovies();
  }
  
  // Infinite scroll / pagination support
  window.addEventListener('scroll', handleScroll);
});

/**
 * Show placeholder movies for demo
 */
function showPlaceholderMovies() {
  const placeholderMovies = [
    {
      id: 1,
      title: "The Dreamer's Journey",
      overview: "A captivating story of adventure and self-discovery.",
      vote_average: 8.2,
      vote_count: 1542,
      release_date: "2023-01-15",
      poster_path: "/placeholder.jpg",
      genre_ids: [12, 14, 28]
    },
    {
      id: 2,
      title: "Midnight Memories",
      overview: "Romantic drama that explores love in the city lights.",
      vote_average: 7.8,
      vote_count: 892,
      release_date: "2022-11-03",
      poster_path: "/placeholder.jpg",
      genre_ids: [18, 10749]
    },
    {
      id: 3,
      title: "Neon Sunset",
      overview: "Sci-fi thriller with stunning visuals and suspense.",
      vote_average: 7.5,
      vote_count: 2310,
      release_date: "2023-06-22",
      poster_path: "/placeholder.jpg",
      genre_ids: [878, 28, 53]
    }
  ];

  // Render placeholder movies with genres
  fetchGenres().then(genres => {
    const genreMap = new Map(genres.map(g => [g.id, g.name]));
    renderMovies(placeholderMovies, false, genreMap);
  });
}

/**
 * Handle scroll for infinite scroll / pagination
 */
function handleScroll() {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
    // Load more movies
    currentPage++;
    loadMoreMovies();
  }
}

/**
 * Load more movies (infinite scroll)
 */
async function loadMoreMovies() {
  const moreMovies = await fetchPopularMovies(currentPage);
  if (moreMovies.length > 0) {
    filteredMovies = [...filteredMovies, ...moreMovies];
    renderMovies(filteredMovies, false, genreMap);
  }
}