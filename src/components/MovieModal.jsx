function MovieModal({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close" onClick={onClose}>&times;</span>

        <div className="modal-body">
          <img src={movie.Poster} alt={movie.Title} className="modal-img" />
          
          <div className="modal-info">
            <h2>{movie.Title}</h2>
            <p><strong>Year:</strong> {movie.Year}</p>
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p className="plot"><strong>Plot:</strong> {movie.Plot}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
