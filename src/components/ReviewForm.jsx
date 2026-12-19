import { useState } from "react";
import { Link } from "react-router-dom";
import Rating from "./Rating";

// ratings and reviews
function ReviewForm({ savedEntry, onSave }) {
  const [entry, setEntry] = useState(
    savedEntry || {
      bookRating: 0,
      movieRating: 0,
      bookReview: "",
      movieReview: "",
      bookStatus: "",
      movieStatus: "",
      artworkVote: "",
    }
  );

  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);

    try {
      await onSave(entry);
      setMessage("Saved to My Diary.");
    } catch {
      setMessage("Could not save comparison.");
    } finally {
      setSaving(false);
    }
  }

  let winner = "Rate both versions";

  if (entry.bookRating > 0 && entry.movieRating > 0) {
    if (entry.bookRating > entry.movieRating) {
      winner = "Book Wins";
    } else if (entry.movieRating > entry.bookRating) {
      winner = "Movie Wins";
    } else {
      winner = "Tie";
    }
  }

  return (
    <section className="review-form">
      <h2>My comparison</h2>

      <p className="review-intro">
        Rate each version and keep track of your thoughts.
      </p>

      <div className="review-grid">
        <div className="review-card">
          <h3>Book</h3>
          <p>Book rating</p>

          <Rating
            rating={entry.bookRating}
            setRating={(rating) => setEntry({ ...entry, bookRating: rating })}
          />

          <label>
            Reading status
            <select
              value={entry.bookStatus}
              onChange={(e) =>
                setEntry({
                  ...entry,
                  bookStatus: e.target.value,
                })
              }
            >
              <option value="">Select status</option>
              <option>Want to Read</option>
              <option>Currently Reading</option>
              <option>Finished</option>
            </select>
          </label>

          <label>
            Book review
            <textarea
              value={entry.bookReview}
              onChange={(e) =>
                setEntry({
                  ...entry,
                  bookReview: e.target.value,
                })
              }
              placeholder="What did you think of the book?"
              rows="4"
            />
          </label>
        </div>

        <div className="review-card">
          <h3>Movie</h3>
          <p>Movie rating</p>

          <Rating
            rating={entry.movieRating}
            setRating={(rating) => setEntry({ ...entry, movieRating: rating })}
          />

          <label>
            Watching status
            <select
              value={entry.movieStatus}
              onChange={(e) =>
                setEntry({
                  ...entry,
                  movieStatus: e.target.value,
                })
              }
            >
              <option value="">Select status</option>
              <option>Want to Watch</option>
              <option>Watched</option>
            </select>
          </label>

          <label>
            Movie review
            <textarea
              value={entry.movieReview}
              onChange={(e) =>
                setEntry({
                  ...entry,
                  movieReview: e.target.value,
                })
              }
              placeholder="What did you think of the movie?"
              rows="4"
            />
          </label>
        </div>
      </div>

      {/* cover vs poster */}
      <div className="comparison-bottom">
        <div className="artwork-vote">
          <h3>Cover vs. Poster</h3>
          <p>Which artwork do you prefer?</p>

          <div className="artwork-options">
            <button
              className={entry.artworkVote === "Book cover" ? "selected" : ""}
              onClick={() =>
                setEntry({
                  ...entry,
                  artworkVote:
                    entry.artworkVote === "Book cover" ? "" : "Book cover",
                })
              }
            >
              Book cover
            </button>

            <button
              className={entry.artworkVote === "Movie poster" ? "selected" : ""}
              onClick={() =>
                setEntry({
                  ...entry,
                  artworkVote:
                    entry.artworkVote === "Movie poster" ? "" : "Movie poster",
                })
              }
            >
              Movie poster
            </button>
          </div>
        </div>

        <div className="verdict">
          <p>YOUR VERDICT</p>
          <h3>{winner}</h3>
        </div>
      </div>

      <button className="primary-button" onClick={handleSave} disabled={saving}>
        {saving
          ? "Saving..."
          : savedEntry
          ? "Update diary entry"
          : "Save to My Diary"}
      </button>

      <p className="save-message">{message}</p>

      {savedEntry && (
        <Link to="/diary" className="back-link">
          Go to My Diary
        </Link>
      )}
    </section>
  );
}

export default ReviewForm;
