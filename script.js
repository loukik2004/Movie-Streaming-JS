// ==============================
// TMDB Configuration
// ==============================

const API_KEY = "5d17babb3a7e828539a59dbfd6569567";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const BACKDROP_BASE_URL = "https://image.tmdb.org/t/p/original";

// ==============================
// DOM Elements
// ==============================

const trendingMoviesContainer = document.getElementById("trendingMoviesContainer");
const popularMoviesContainer = document.getElementById("popularMoviesContainer");
const searchInput = document.getElementById("searchInput");
const trendingHeading = document.querySelector(".trending-movies h2");

const hero = document.querySelector(".hero");
const heroTitle = document.querySelector(".hero-content h2");
const heroDescription = document.querySelector(".hero-content p");
const heroRating = document.getElementById("heroRating");
const heroReleaseDate = document.getElementById("heroRelease");

// ==============================
// Helper Functions
// ==============================

// Returns a random movie from the movies array
function getRandomMovie(movies) {
    const randomIndex = Math.floor(Math.random() * movies.length);
    return movies[randomIndex];
}

// Updates the Hero section with the selected movie
function updateHero(movie) {
    hero.style.background = `linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.2)), url(${BACKDROP_BASE_URL}${movie.backdrop_path})`;

    heroTitle.textContent = movie.title;

    hero.style.backgroundSize = "cover";
    hero.style.backgroundPosition = "center";
    hero.style.backgroundRepeat = "no-repeat";

    heroDescription.textContent = movie.overview;
    heroRating.textContent = `Rating: ${movie.vote_average.toFixed(1)}/10`;
    heroReleaseDate.textContent = `Release Year: ${movie.release_date.substring(0, 4)}`;
}

// ==============================
// Search Functionality
// ==============================

// Search movies when the user presses Enter
searchInput.addEventListener("keydown", async (e) => {
    if (e.key === "Enter") {
        const searchQuery = searchInput.value.trim();

        if (searchQuery === "") {
            return;
        }

        const query = encodeURIComponent(searchQuery);

        trendingHeading.textContent = `Search Results for ${searchQuery}`;

        await getMovies(
            `/search/movie?query=${query}&api_key=${API_KEY}`,
            trendingMoviesContainer
        );
    }
});

// Restore trending movies when search input is cleared
searchInput.addEventListener("input", async () => {
    if (searchInput.value.trim() !== "") {
        return;
    }

    trendingHeading.textContent = "Trending Movies";

    await getMovies(
        `/trending/movie/day?api_key=${API_KEY}`,
        trendingMoviesContainer
    );
});

// ==============================
// Fetch & Render Movies
// ==============================

// Fetches movies from TMDB and renders movie cards
async function getMovies(path, container) {
    try {
        const response = await fetch(`${BASE_URL}${path}`);
        
        if (!response.ok) {
            throw new Error("Failed to fetch movies");
        }

        const data = await response.json();

        container.innerHTML = "";

        // Update Hero only for Trending Movies
        if (path.includes("trending/movie/day")) {
            const randomMovie = getRandomMovie(data.results);
            updateHero(randomMovie);
        }

        for (const movie of data.results) {
            const movieElement = document.createElement("article");

            movieElement.classList.add("movie-card");

            movieElement.innerHTML = `
                <img src="${IMAGE_BASE_URL}${movie.poster_path}" alt="${movie.title}">
                <h3>${movie.title}</h3>
                <div class="movie-meta">
                    <span>Rating: ${movie.vote_average.toFixed(1)}</span>
                    <span>Release Year: ${movie.release_date.substring(0, 4)}</span>
                </div>
            `;

            container.append(movieElement);
        }

        console.log(data);

    } catch (error) {
        console.error("Error fetching movies:", error);
        container.innerHTML = "<p>Failed to load movies. Please try again later.</p>";
    }
}

// ==============================
// Initial Page Load
// ==============================

getMovies(`/trending/movie/day?api_key=${API_KEY}`, trendingMoviesContainer);
getMovies(`/movie/popular?api_key=${API_KEY}`, popularMoviesContainer);