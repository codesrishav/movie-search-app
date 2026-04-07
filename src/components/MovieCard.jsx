function MovieCard({ movie, onSelect, onFav, isFav }) {
  return (
    <div className="card" onClick={() => onSelect(movie.imdbID)}>
      
      {/* POSTER */}
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450"
        }
        alt={movie.Title}
      />

      {/* FAVORITE BUTTON */}
      <button
        className={`fav-btn ${isFav ? "active" : ""}`}
        onClick={(e) => {
          e.stopPropagation();
          onFav(movie);
        }}
      >
        {isFav ? "❤️" : "🤍"}
      </button>

      {/* OVERLAY */}
      <div className="card-overlay">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
      </div>
    </div>
  );
}

export default MovieCard;