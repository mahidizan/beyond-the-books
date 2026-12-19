import { Link } from "react-router-dom";

function getWinner(entry) {
  if (!entry.bookRating || !entry.movieRating) {
    return "Not rated yet";
  }

  if (entry.bookRating > entry.movieRating) {
    return "Book Wins";
  }

  if (entry.movieRating > entry.bookRating) {
    return "Movie Wins";
  }

  return "Tie";
}

// diary page
function Diary({ entries, pairs, onDelete }) {
  const finished = entries.filter(
    (entry) => entry.bookStatus === "Finished"
  ).length;

  const watched = entries.filter(
    (entry) => entry.movieStatus === "Watched"
  ).length;

  const bookWins = entries.filter(
    (entry) => getWinner(entry) === "Book Wins"
  ).length;

  const movieWins = entries.filter(
    (entry) => getWinner(entry) === "Movie Wins"
  ).length;

  const ties = entries.filter((entry) => getWinner(entry) === "Tie").length;

  function removeEntry(id) {
    if (window.confirm("Delete this diary entry?")) {
      onDelete(id).catch(() => alert("Could not delete entry."));
    }
  }

  return (
    <main className="app">
      <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
      <h1 className="page-title">My Diary</h1>

      <p className="diary-intro">
        Keep track of your books, movies and comparisons.
      </p>

      <div className="stats-grid">
        <div className="stat">
          <h2>{entries.length}</h2>
          <p>Saved adaptations</p>
        </div>

        <div className="stat">
          <h2>{finished}</h2>
          <p>Books finished</p>
        </div>

        <div className="stat">
          <h2>{watched}</h2>
          <p>Movies watched</p>
        </div>

        <div className="stat">
          <h2>
            {bookWins} / {movieWins} / {ties}
          </h2>
          <p>Book / Movie / Tie</p>
        </div>
      </div>

      <h2 className="diary-heading">Saved entries</h2>

      {entries.length === 0 && <p>You haven't saved any comparisons yet.</p>}

      {entries.map((entry) => {
        const pair = pairs.find((item) => item.id === entry.pairId);

        if (!pair) return null;

        return (
          <article className="diary-entry" key={entry.id}>
            <h2>{pair.title}</h2>

            <p className="diary-winner">
              {getWinner(entry)}
              {entry.artworkVote && ` · ${entry.artworkVote} preferred`}
            </p>

            <div className="diary-reviews">
              <div>
                <h3>Book · {entry.bookRating}/5</h3>
                <p>{entry.bookStatus}</p>
                <p>{entry.bookReview}</p>
              </div>

              <div>
                <h3>Movie · {entry.movieRating}/5</h3>
                <p>{entry.movieStatus}</p>
                <p>{entry.movieReview}</p>
              </div>
            </div>

            <div className="diary-actions">
              <Link className="back-link" to={`/comparison/${pair.id}`}>
                Edit entry
              </Link>

              <Link className="back-link" to={`/print/${pair.id}`}>
                Save as PDF
              </Link>

              <button
                className="back-link"
                onClick={() => removeEntry(entry.id)}
              >
                Delete
              </button>
            </div>
          </article>
        );
      })}
    </main>
  );
}

export default Diary;
