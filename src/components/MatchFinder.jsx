import { useState } from "react";
import { searchBooks } from "../api/openLibrary";
import { searchMovies } from "../api/tmdb";

function MatchFinder({ onAdd }) {
  const [bookQuery, setBookQuery] = useState("");
  const [movieQuery, setMovieQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [movies, setMovies] = useState([]);
  const [book, setBook] = useState(null);
  const [movie, setMovie] = useState(null);
  const [genre, setGenre] = useState("Drama");
  const [bookMessage, setBookMessage] = useState("");
  const [movieMessage, setMovieMessage] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  function getISBN(item) {
    const ids = item.isbn || [];
    return ids.find((id) => id.length === 13) || ids[0];
  }

  // book search
  function handleBookSearch(event) {
    event.preventDefault();
    setBook(null);
    setBooks([]);
    setBookMessage("Searching...");
    setMessage("");

    searchBooks(bookQuery)
      .then((results) => {
        setBooks(results);
        setBookMessage(results.length === 0 ? "No books found." : "");
      })
      .catch(() => setBookMessage("Could not load books."));
  }

  // movie search
  function findMovies(query) {
    setMovie(null);
    setMovies([]);
    setMovieMessage("Searching...");
    setMessage("");

    searchMovies(query)
      .then((results) => {
        setMovies(results);
        setMovieMessage(results.length === 0 ? "No movies found." : "");
      })
      .catch(() => setMovieMessage("Could not load movies."));
  }

  function handleMovieSearch(event) {
    event.preventDefault();
    findMovies(movieQuery);
  }

  function selectBook(item) {
    setBook(item);
    setMessage("");

    if (!movie && !movieQuery) {
      setMovieQuery(item.title);
      findMovies(item.title);
    }
  }

  // add adaptation
  async function addAdaptation() {
    if (!book || !movie) {
      setMessage("Choose a book and a movie first.");
      return;
    }

    const isbn = getISBN(book);

    if (!isbn) {
      setMessage("This book does not have an ISBN.");
      return;
    }

    const pair = {
      id: isbn + "-" + movie.id,
      title: book.title,
      movieTitle: movie.title,
      author: book.author_name?.join(", ") || "Unknown",
      bookYear: String(book.first_publish_year || ""),
      movieYear: movie.release_date?.slice(0, 4) || "",
      genre: genre,
      isbn: isbn,
      movieId: movie.id,
      description: "",
    };

    setSaving(true);

    try {
      if (await onAdd(pair)) {
        setMessage("Adaptation added to your collection.");
      } else {
        setMessage("This adaptation is already in your collection.");
      }
    } catch {
      setMessage("Could not save adaptation.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="match-finder">
      <h2>Find an adaptation</h2>

      <p>
        Search for a book, then confirm which movie is based on it. You can
        change the movie search if the titles are different.
      </p>

      <div className="match-grid">
        <div>
          <h3>1. Choose a book</h3>

          <form className="match-search" onSubmit={handleBookSearch}>
            <input
              value={bookQuery}
              onChange={(e) => setBookQuery(e.target.value)}
              placeholder="Search books"
              required
            />

            <button type="submit">Search books</button>
          </form>

          <p>{bookMessage}</p>

          <div className="match-results">
            {books.map((item) => (
              <button
                key={item.key}
                className={
                  book?.key === item.key
                    ? "match-result selected"
                    : "match-result"
                }
                onClick={() => selectBook(item)}
                disabled={!getISBN(item)}
              >
                <strong>{item.title}</strong>

                <span>
                  {item.author_name?.join(", ")}
                  {" · "}
                  {item.first_publish_year}
                </span>

                <span>ISBN: {getISBN(item) || "Not available"}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3>2. Choose a movie</h3>

          <form className="match-search" onSubmit={handleMovieSearch}>
            <input
              value={movieQuery}
              onChange={(e) => setMovieQuery(e.target.value)}
              placeholder="Search movies"
              required
            />

            <button type="submit">Search movies</button>
          </form>

          <p>{movieMessage}</p>

          <div className="match-results">
            {movies.map((item) => (
              <button
                key={item.id}
                className={
                  movie?.id === item.id
                    ? "match-result selected"
                    : "match-result"
                }
                onClick={() => {
                  setMovie(item);
                  setMessage("");
                }}
              >
                <strong>{item.title}</strong>
                <span>{item.release_date?.slice(0, 4)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="match-confirm">
        <h3>3. Confirm this adaptation</h3>

        {book && movie && (
          <p>
            {book.title} ({book.first_publish_year}) and {movie.title} (
            {movie.release_date?.slice(0, 4)})
          </p>
        )}

        <label>
          Genre{" "}
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option>Science Fiction</option>
            <option>Fantasy</option>
            <option>Romance</option>
            <option>Mystery</option>
            <option>Drama</option>
            <option>Horror</option>
            <option>Adventure</option>
          </select>
        </label>

        <button
          className="primary-button"
          onClick={addAdaptation}
          disabled={!book || !movie || saving}
        >
          {saving ? "Saving..." : "Confirm and add"}
        </button>

        <p>{message}</p>
      </div>
    </section>
  );
}

export default MatchFinder;
