import { useState } from "react";
import AdaptationCard from "../components/AdaptationCard";
import MatchFinder from "../components/MatchFinder";

const genres = [
  "All",
  "Science Fiction",
  "Fantasy",
  "Romance",
  "Mystery",
  "Drama",
  "Horror",
  "Adventure",
];

// discover page
function Discover({ pairs, onAdd }) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [showFinder, setShowFinder] = useState(false);

  async function addAdaptation(pair) {
    const exists = pairs.find(
      (item) => item.isbn === pair.isbn && item.movieId === pair.movieId
    );

    if (exists) {
      return false;
    }

    await onAdd(pair);

    setQuery("");
    setGenre("All");

    return true;
  }

  const results = pairs.filter((pair) => {
    const matchesSearch =
      pair.title.toLowerCase().includes(query.toLowerCase()) ||
      pair.author.toLowerCase().includes(query.toLowerCase()) ||
      (pair.movieTitle || "").toLowerCase().includes(query.toLowerCase());

    const matchesGenre = genre === "All" || pair.genre === genre;

    return matchesSearch && matchesGenre;
  });

  return (
    <main className="app">
      <section className="hero">
        <p className="eyebrow">FROM THE PAGE TO THE SCREEN</p>

        <h1>
          One story.
          <br />
          Two ways to experience it.
        </h1>

        <p>
          Discover the books behind your favorite movies. Find your next read,
          watch the adaptation, and decide which version you prefer.
        </p>

        <a className="hero-button" href="#collection">
          Explore adaptations
        </a>
      </section>

      <section className="collection" id="collection">
        <div className="section-header">
          <div>
            <p className="eyebrow">THE COLLECTION</p>
            <h2>Discover adaptations</h2>
          </div>

          <p>{results.length} adaptations</p>
        </div>

        <button
          className="finder-link"
          onClick={() => setShowFinder(!showFinder)}
        >
          {showFinder ? "Close match finder" : "Find and add an adaptation"}
        </button>

        {showFinder && <MatchFinder onAdd={addAdaptation} />}

        <div className="search-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search books or movies..."
          />

          <button
            onClick={() => {
              setQuery("");
              setGenre("All");
            }}
          >
            Clear
          </button>
        </div>

        <div className="genre-filters">
          {genres.map((item) => (
            <button
              key={item}
              className={genre === item ? "active" : ""}
              onClick={() => setGenre(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {results.length === 0 && <p>No adaptations found.</p>}

        <div className="adaptation-grid">
          {results.map((pair) => (
            <AdaptationCard key={pair.id} pair={pair} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Discover;
