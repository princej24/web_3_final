# API Documentation

This document describes the backend API endpoints for the project.

Base URL: /api

Models
- Publisher: { _id, name, country, foundedYear }
- Game: { _id, title, publisher, releaseDate, platforms, genres, reviews }
- Review: { _id, game, reviewerName, rating, comment, date }

Endpoints

Publishers
- GET /api/publishers — list publishers
- GET /api/publishers/:id — get publisher by id
- POST /api/publishers — create publisher (body: name, country, foundedYear)
- PUT /api/publishers/:id — update publisher
- DELETE /api/publishers/:id — delete publisher

Games
- GET /api/games — list games (populates publisher)
- GET /api/games/:id — get game by id (populates publisher and reviews)
- POST /api/games — create game (body: title, publisher (id), releaseDate, platforms, genres)
- PUT /api/games/:id — update game
- DELETE /api/games/:id — delete game

Reviews
- GET /api/reviews — list reviews (populates game)
- GET /api/reviews/:id — get review by id
- POST /api/reviews — create review (body: game (id), reviewerName, rating, comment)
- PUT /api/reviews/:id — update review
- DELETE /api/reviews/:id — delete review

Authentication

This scaffold does not implement authentication by default. If you require protected endpoints, we can add JWT-based auth and middleware.

Request/Response formats are JSON. Example create game request:

{
  "title": "My Game",
  "publisher": "6412...",
  "releaseDate": "2025-12-10",
  "platforms": ["PC","Switch"],
  "genres": ["Action","RPG"]
}
