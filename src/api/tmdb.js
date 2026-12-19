import axios from "axios";

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

// movie search
export function searchMovies(query) {
  return tmdb
    .get("/search/movie", {
      params: {
        query: query,
        include_adult: false,
      },
    })
    .then((res) => res.data.results);
}

// movie details
export function getMovie(movieId) {
  return tmdb.get(`/movie/${movieId}`).then((res) => res.data);
}
