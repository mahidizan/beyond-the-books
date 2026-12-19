import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getBook } from "../api/openLibrary";
import { getMovie } from "../api/tmdb";
import ReviewForm from "../components/ReviewForm";

// comparison page
function Comparison({ pairs, entries, onSave }) {
  const { id } = useParams();
  const pair = pairs.find((item) => item.id === id);

  const [book, setBook] = useState(null);
  const [movie, setMovie] = useState(null);
  const [bookError, setBookError] = useState(false);
  const [movieError, setMovieError] = useState(false);

  useEffect(() => {
    if (pair) {
      getBook(pair.isbn)
        .then((data) => setBook(data))
        .catch(() => setBookError(true));

      getMovie(pair.movieId)
        .then((data) => setMovie(data))
        .catch(() => setMovieError(true));
    }
  }, [pair]);

  if (!pair) {
    return (
      <main className="app">
        <Link to="/">Back to Discover</Link>
        <p>Adaptation not found.</p>
      </main>
    );
  }

  const bookCover = `https://covers.openlibrary.org/b/isbn/${pair.isbn}-L.jpg?default=false`;

  const bookDescription =
    typeof book?.description === "string"
      ? book.description
      : book?.description?.value;

  return (
    <main className="app">
      <Link to="/" className="back-link">
        Back to Discover
      </Link>

      <section className="comparison-heading">
        <p className="eyebrow">BOOK VS. MOVIE</p>
        <h1>{pair.title}</h1>
        <p>
          {pair.genre} · {pair.author}
        </p>
      </section>

      <div className="comparison-grid">
        <div className="detail-card">
          <img src={bookCover} alt={pair.title} />

          <div>
            <p className="eyebrow">THE BOOK</p>
            <h2>{pair.title}</h2>
            <p>By {pair.author}</p>
            <p>First published: {pair.bookYear}</p>
            <p>ISBN: {pair.isbn}</p>

            {book?.number_of_pages && <p>{book.number_of_pages} pages</p>}

            <p>
              {bookDescription ||
                pair.description ||
                "No description available."}
            </p>

            {bookError && <p>Could not load additional book details.</p>}
          </div>
        </div>

        <div className="detail-card">
          {movie?.poster_path ? (
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
          ) : (
            <div className="missing-art">
              {movieError || movie ? "No poster available" : "Loading..."}
            </div>
          )}

          <div>
            <p className="eyebrow">THE MOVIE</p>
            <h2>{movie?.title || pair.movieTitle || pair.title}</h2>

            <p>Released: {movie?.release_date || pair.movieYear}</p>

            {movie?.runtime && <p>{movie.runtime} minutes</p>}

            <p>{movie?.overview || "No description available."}</p>

            {movieError && <p>Could not load additional movie details.</p>}
          </div>
        </div>
      </div>

      <ReviewForm
        key={pair.id}
        savedEntry={entries.find((entry) => entry.pairId === pair.id)}
        onSave={(entry) => onSave(pair.id, entry)}
      />
    </main>
  );
}

export default Comparison;
