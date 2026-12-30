# Project2: Moodify

Summary: Moodify is an application that allows users to search for their favorite songs and create playlists base off their mood. When you search for songs, you will receive the artists name, artwork cover, track title, and the stream link if you wish to watch their music video. This app can create customizable playlists according to your tastes without those unwanted songs. 

Contributers:
Samantha Mack
Samuel Steinberg
Jasmine Benson
Paul Pearce
Kenny Benavides.

Technologies Used:

Foundation for CSS
Deployed with Heroku
iTunes Search API
Node.js and Express.js
NPM packages used mysql2, passport, passport-jwt, passport-local-sequelize, and sequelize

## Running it locally

You need [Node.js](https://nodejs.org) 18 or newer and MySQL 8.

1. Create the database. By default the app connects as `root` with the password `rootroot`:

   ```sql
   CREATE DATABASE moodify_db;
   ```

   To use a different login or server, set `JAWSDB_URL` in `.env`, for example `JAWSDB_URL=mysql://user:password@localhost:3306/moodify_db`.

2. Install and start:

   ```bash
   npm install
   npm start
   ```

3. Open http://localhost:3000/login, register a user, then log in. The tables are created automatically on first start.

`npm run dev` restarts the server whenever a file changes.
