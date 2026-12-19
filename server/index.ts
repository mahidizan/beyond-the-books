import express from "express";
import { prisma } from "./lib/prisma";

const app = express();
app.use(express.json());

// diary
app.get("/api/:browserId/entries", async (req, res) => {
  const entries = await prisma.entry.findMany({
    where: { browserId: req.params.browserId },
    orderBy: { createdAt: "desc" },
  });

  res.json(entries);
});

app.post("/api/:browserId/entries", async (req, res) => {
  const {
    pairId,
    bookRating,
    movieRating,
    bookReview,
    movieReview,
    bookStatus,
    movieStatus,
    artworkVote,
  } = req.body;

  const entry = await prisma.entry.create({
    data: {
      browserId: req.params.browserId,
      pairId,
      bookRating,
      movieRating,
      bookReview,
      movieReview,
      bookStatus,
      movieStatus,
      artworkVote,
    },
  });

  res.status(201).json(entry);
});

app.patch("/api/:browserId/entries/:id", async (req, res) => {
  const {
    bookRating,
    movieRating,
    bookReview,
    movieReview,
    bookStatus,
    movieStatus,
    artworkVote,
  } = req.body;

  const entry = await prisma.entry.update({
    where: {
      id: Number(req.params.id),
      browserId: req.params.browserId,
    },
    data: {
      bookRating,
      movieRating,
      bookReview,
      movieReview,
      bookStatus,
      movieStatus,
      artworkVote,
    },
  });

  res.json(entry);
});

app.delete("/api/:browserId/entries/:id", async (req, res) => {
  await prisma.entry.delete({
    where: {
      id: Number(req.params.id),
      browserId: req.params.browserId,
    },
  });

  res.status(204).end();
});

// adaptations
app.get("/api/:browserId/adaptations", async (req, res) => {
  const adaptations = await prisma.adaptation.findMany({
    where: { browserId: req.params.browserId },
  });

  res.json(adaptations);
});

app.post("/api/:browserId/adaptations", async (req, res) => {
  const {
    id,
    title,
    movieTitle,
    author,
    bookYear,
    movieYear,
    genre,
    isbn,
    movieId,
    description,
  } = req.body;

  const adaptation = await prisma.adaptation.create({
    data: {
      browserId: req.params.browserId,
      id,
      title,
      movieTitle,
      author,
      bookYear,
      movieYear,
      genre,
      isbn,
      movieId,
      description,
    },
  });

  res.status(201).json(adaptation);
});

const PORT = 3001;

app.listen(PORT, "127.0.0.1", () =>
  console.log(`API running on http://localhost:${PORT}`)
);
