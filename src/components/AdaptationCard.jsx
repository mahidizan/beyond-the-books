import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMovie } from "../api/tmdb";

function AdaptationCard({ pair }) {
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    getMovie(pair.movieId)
      .then((data) => setMovie(data))
      .catch(() => setError(true));
  }, [pair.movieId]);

  const bookCover = `https://covers.openlibrary.org/b/isbn/${pair.isbn}-M.jpg?default=false`;

  return (
    <Link className="adaptation-card" to={`/comparison/${pair.id}`}>
      <div className="artwork-pair">
        <div>
          <img src={bookCover} alt={pair.title} />
          <p className="art-label">BOOK {pair.bookYear}</p>
        </div>

        <div>
          {movie && movie.poster_path ? (
            <img
              src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
              alt={movie.title}
            />
          ) : (
            <div className="missing-art">
              {error || movie ? "No poster available" : "Loading..."}
            </div>
          )}

          <p className="art-label">MOVIE {pair.movieYear}</p>
        </div>
      </div>

      <p className="genre-tag">{pair.genre}</p>
      <h3>{pair.title}</h3>
      <p className="author">{pair.author}</p>
    </Link>
  );
}

export default AdaptationCard;
