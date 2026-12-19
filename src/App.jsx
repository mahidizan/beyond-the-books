import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import adaptations from "./data/adaptations";
import Discover from "./pages/Discover";
import Comparison from "./pages/Comparison";
import Diary from "./pages/Diary";
import PrintComparison from "./pages/PrintComparison";
import {
  getEntries,
  createEntry,
  updateEntry,
  deleteEntry,
  getAdaptations,
  createAdaptation,
} from "./api/diary";
import "./App.css";

function App() {
  const [pairs, setPairs] = useState(adaptations);
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const added = await getAdaptations();
        const saved = await getEntries();

        setPairs([...adaptations, ...added]);
        setEntries(saved);
      } catch {
        setError("Could not connect to the database.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // save and update
  async function saveEntry(pairId, entry) {
    const existing = entries.find((item) => item.pairId === pairId);

    if (existing) {
      const updated = await updateEntry(existing.id, entry);

      setEntries(
        entries.map((item) => (item.id === updated.id ? updated : item))
      );
    } else {
      const saved = await createEntry({ ...entry, pairId });
      setEntries([saved, ...entries]);
    }
  }

  async function removeEntry(id) {
    await deleteEntry(id);
    setEntries(entries.filter((item) => item.id !== id));
  }

  async function addPair(pair) {
    const saved = await createAdaptation(pair);
    setPairs([...pairs, saved]);
  }

  return (
    <BrowserRouter>
      <header className="navbar">
        <div className="nav-inner">
          <Link to="/" className="logo">
            Beyond the Books
          </Link>

          <nav>
            <Link to="/">Discover</Link>
            <Link to="/diary">My Diary</Link>
            <Link to="/credits">Credits</Link>
          </nav>
        </div>
      </header>

      {loading ? (
        <main className="app">Loading...</main>
      ) : error ? (
        <main className="app">{error}</main>
      ) : (
        <Routes>
          <Route
            path="/"
            element={<Discover pairs={pairs} onAdd={addPair} />}
          />

          <Route
            path="/comparison/:id"
            element={
              <Comparison pairs={pairs} entries={entries} onSave={saveEntry} />
            }
          />

          <Route
            path="/diary"
            element={
              <Diary pairs={pairs} entries={entries} onDelete={removeEntry} />
            }
          />

          <Route
            path="/print/:id"
            element={<PrintComparison pairs={pairs} entries={entries} />}
          />

          <Route
            path="/credits"
            element={
              <main className="app">
                <h1 className="page-title">Credits</h1>
                <p>This project uses the TMDB API and Open Library API.</p>
                <p>
                  This product uses the TMDB API but is not endorsed or
                  certified by TMDB.
                </p>
              </main>
            }
          />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;
