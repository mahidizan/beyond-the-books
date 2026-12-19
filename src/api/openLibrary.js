import axios from "axios";

const openLibrary = axios.create({
  baseURL: "https://openlibrary.org",
});

// book search
export function searchBooks(query) {
  return openLibrary
    .get("/search.json", {
      params: {
        q: query,
        limit: 30,
        fields: "key,title,author_name,first_publish_year,isbn,cover_i",
      },
    })
    .then((res) => res.data.docs);
}

// book details
export function getBook(isbn) {
  return openLibrary.get(`/isbn/${isbn}.json`).then((res) => res.data);
}
