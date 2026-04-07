import { useState, useEffect } from "react";
import "./App.css";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal";

const API_KEY = "22ed68b6";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [movieDetails, setMovieDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  const [activeTab, setActiveTab] = useState("Home");
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("fav")) || []
  );

  // ================= FETCH MOVIES =================
  const fetchMovies = async () => {
    if (!search.trim()) return;

    setLoading(true);
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`
    );
    const data = await res.json();
    setMovies(data.Search || []);
    setLoading(false);
  };

  // ================= DEBOUNCE =================
  useEffect(() => {
    const timer = setTimeout(fetchMovies, 500);
    return () => clearTimeout(timer);
  }, [search]);

  // ================= FETCH DETAILS =================
  const fetchDetails = async (id) => {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
    );
    const data = await res.json();
    setMovieDetails(data);
  };

  // ================= FAVORITES =================
  const toggleFavorite = (movie) => {
    let updated;

    if (favorites.find((m) => m.imdbID === movie.imdbID)) {
      updated = favorites.filter((m) => m.imdbID !== movie.imdbID);
    } else {
      updated = [...favorites, movie];
    }

    setFavorites(updated);
    localStorage.setItem("fav", JSON.stringify(updated));
  };

  // ================= RETURN =================
 return (
  <>
    {/* 🔥 NAVBAR */}
    <div className="navbar">
      <h2 className="logo">MovieFlix</h2>

      <div className="nav-links">
        {["Home", "Movies", "Favorites"].map((tab) => (
          <span
            key={tab}
            className={`nav-item ${
              activeTab === tab ? "active" : ""
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "Home" && "🏠"}
            {tab === "Movies" && "🎬"}
            {tab === "Favorites" && "❤️"} {tab}
          </span>
        ))}
      </div>

      {/* PROFILE */}
      <div
        className="profile"
        onClick={() => setShowProfileMenu(!showProfileMenu)}
      >
        <img src="https://i.pravatar.cc/40" alt="profile" />

        
      </div>
    </div>

    <div className="app">

      {/* ================= HOME = LANDING ================= */}
      {activeTab === "Home" && (
        <div className="landing">
          <div className="overlay">
            <h1 className="hero-title">🎬 MovieFlix</h1>
            <p className="hero-subtitle">
              Discover movies, explore details, and build your favorites 🍿
            </p>

            <button
              className="start-btn"
              onClick={() => setActiveTab("Movies")}
            >
              Explore Movies
            </button>
          </div>
        </div>
      )}

      {/* ================= MOVIES ================= */}
      {activeTab === "Movies" && (
        <>
          <input
            className="search-bar"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading && <p>Loading...</p>}

          <div className="movies">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onSelect={fetchDetails}
                onFav={toggleFavorite}
                isFav={favorites.some(
                  (m) => m.imdbID === movie.imdbID
                )}
              />
            ))}
          </div>
        </>
      )}

      {/* ================= FAVORITES ================= */}
      {activeTab === "Favorites" && (
        <>
          <h2>Your Favorites ❤️</h2>

          {favorites.length === 0 ? (
  <div className="empty">
    <h3>No Favorites Yet ❤️</h3>
    <p>Add movies to see them here</p>
  </div>
)  : (
            <div className="movies">
              {favorites.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onSelect={fetchDetails}
                  onFav={toggleFavorite}
                  isFav={true}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* MODAL */}
      <MovieModal
        movie={movieDetails}
        onClose={() => setMovieDetails(null)}
      />
    </div>
  </>
);
}

export default App;