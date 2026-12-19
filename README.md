# Beyond the Books

Mahi Dizan  
Web Development Final Project

## About

Beyond the Books is a personal website where users can discover books and their movie adaptations, compare both versions, and save their ratings and reviews.

## Features

- Discover 35 books and movies adaptations
- Search and filter by genre
- Find and add new adaptations
- Rate and review books and movies
- Track reading and watching progress
- Compare book covers and movie posters
- Save, edit and delete diary entries
- Export comparisons as a PDF

## Technologies

- HTML, CSS and JavaScript
- React and Vite
- React Router
- Axios
- Open Library API
- TMDB API
- Express
- Prisma
- PostgreSQL

## Data Storage

Diary entries and added adaptations are stored in PostgreSQL. Each browser has a unique ID stored in localStorage to keep its entries separate.

## Setup

- Run npm install in the main folder and server folder.
- Add TMDB API Read Access token to main.env.
- Create a postgresql database named beyondthebooks.
- Add database url to server/.env.
- Backend:
  - cd server
  - npm ci
- Prisma:
  - npx prisma migrate deploy
  - npx prisma generate
  - npx tsx index.ts
- Frontend (do this in another terminal):
  - npm run dev
- Open link
