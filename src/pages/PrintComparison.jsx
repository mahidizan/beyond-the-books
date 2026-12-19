import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovie } from "../api/tmdb";

// pdf export
function PrintComparison({ pairs, entries }) {
  const { id } = useParams();

  const pair = pairs.find((item) => item.id === id);
  const entry = entries.find((item) => item.pairId === id);
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    if (pair) {
      getMovie(pair.movieId)
        .then(setMovie)
        .catch(() => setMovie(null));
    }
  }, [pair]);

  if (!pair || !entry) {
    return (
      <main className="app">
        <Link to="/diary" className="back-link">
          Back to My Diary
        </Link>
        <p>No saved comparison found.</p>
      </main>
    );
  }

  let winner = "Not rated yet";

  if (entry.bookRating && entry.movieRating) {
    if (entry.bookRating > entry.movieRating) {
      winner = "Book Wins";
    } else if (entry.movieRating > entry.bookRating) {
      winner = "Movie Wins";
    } else {
      winner = "Tie";
    }
  }

  return (
    <main className="app">
      <div className="print-controls">
        <Link to="/diary" className="back-link">
          Back to My Diary
        </Link>

        <h1 className="page-title">Share your comparison</h1>

        <button className="primary-button" onClick={() => window.print()}>
          Save as PDF
        </button>
      </div>

      <section className="print-sheet">
        <header className="print-heading">
          <p>Beyond the Books</p>
          <h1>{pair.title}</h1>
          <p>My book vs. movie comparison</p>
        </header>

        <div className="print-grid">
          <div>
            <img
              src={`https://covers.openlibrary.org/b/isbn/${pair.isbn}-L.jpg`}
              alt={pair.title}
            />

            <h2>{pair.title}</h2>
            <p>
              {pair.author} · {pair.bookYear}
            </p>
            <p>{entry.bookRating}/5 stars</p>
            <p>{entry.bookStatus}</p>
            <h3>Book review</h3>
            <p>{entry.bookReview}</p>
          </div>

          <div>
            {movie?.poster_path && (
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />
            )}

            <h2>{movie?.title || pair.movieTitle || pair.title}</h2>
            <p>Movie · {pair.movieYear}</p>
            <p>{entry.movieRating}/5 stars</p>
            <p>{entry.movieStatus}</p>
            <h3>Movie review</h3>
            <p>{entry.movieReview}</p>
          </div>
        </div>

        <div className="print-verdict">
          <p>My verdict</p>
          <h2>{winner}</h2>

          {entry.artworkVote && <p>{entry.artworkVote} preferred</p>}
        </div>

        <p className="print-credit">
          Book covers: Open Library · Movie posters: TMDB
        </p>
      </section>
    </main>
  );
}

export default PrintComparison;
