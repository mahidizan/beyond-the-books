# Beyond the Books

Mahi Dizan

Web Development Final Project

## About

Beyond the Books is a personal website where users can discover books and their movie adaptations, compare both versions, and save their ratings and reviews.

## Features

- Discover 35 book and movie adaptations
- Search and filter by genre
- Find and add new adaptations
- Rate and review books and movies
- Track reading and watching progress
- Compare book covers and movie posters
- Save, edit and delete diary entries
- Export comparisons as a PDF
- Separate saved entries for each browser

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

- run npm install in the main folder and server folder.
- add your own token to the main .env file.
- create a postgresql database named beyondthebooks.
- add your database url to server/.env:
    createdb beyondthebooks
- backend:
    cd server
    npm ci
- prisma: 
    npx prisma migrate deploy
    npx prisma generate
    npx tsx index.ts

    npm run dev
- open link
## Credits

This project uses the TMDB API and Open Library API.

This product uses the TMDB API but is not endorsed or certified by TMDB.
