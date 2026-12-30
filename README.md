# Ice Scream Lab

**An archive of ice cream flavors that should not exist.**

Ice Scream Lab is a website for bizarre ice cream combinations. Browse the archive, vote on each batch, leave tasting notes, and mix your own creation from a dairy base and a few questionable pantry items.

## Features

| Feature | What it does |
|---|---|
| Flavor archive | 17 starting flavors with ingredients, scores, serving ideas and side effects |
| Search and filters | Search by name, ingredient, `@handle` or batch number. Filter by shelf and sort by likes, score or newest |
| Likes and dislikes | Update the scoop score straight away |
| Tasting notes | Add notes to any flavor and delete your own |
| Mixing bench | Pick a base, up to three pantry items and a bowl, cone, glass or tub. The drawing, taste chart and chaos level change as you choose |
| Your own batches | Create, edit and delete flavors, with an optional photo |
| Maker pages and My lab | See everything one maker created, plus your own batches and liked flavors |
| Dare machine | Spins through the archive and picks a flavor for you |

The layout works on phones, tablets and desktops, and animations respect the reduced motion setting.

## Tech stack

- **Frontend:** React 18, Vite 6, React Router 7, Tailwind CSS 3, Motion, Lucide icons
- **Backend:** Node.js, Express 4, Mongoose, Multer
- **Database:** MongoDB

## How it fits together

The website runs on its own and does not call the backend yet. Votes, notes, handles and new batches are saved in the visitor's browser (`localStorage`), so each visitor only sees their own.

The backend is a separate, early API for creating and listing users. It is not ready for real accounts, because passwords are not hashed yet.

```
frontend/src/
  data/flavors.js   Starting flavors, shelves, bases and pantry items
  pages/            One file per screen
  components/       Header, cards, Chaos Board, scoop drawings, taste chart, animations
  lib/              Scoring, search, sorting, taste blending, validation and browser storage

Backend/src/
  server.js         Starts the API
  routes/           User routes
  models/           User schema
  DB/               Database connection
```

## Run the frontend

You need Node.js 20.19 or newer.

```bash
npm install --prefix frontend
npm run dev --prefix frontend
```

Then open the address shown in the terminal, usually http://localhost:5173.

## Run the backend (optional)

Create `Backend/.env` with your own values:

```
PORT=8080
DB_URL=your_mongodb_connection_string
```

```bash
npm install --prefix Backend
npm run dev --prefix Backend
```

`GET /ping` answers when the server is running.

## Checks

```bash
npm test --prefix frontend
npm run lint --prefix frontend
npm run build --prefix frontend
```

## Links

- **Website:** https://s62-ice-scream-lab1.pages.dev (still shows an earlier version, update pending)
- **Backend:** https://s62-ice-scream-lab-2.onrender.com

## Known limits

- Logging in only sets a handle. There are no passwords or shared accounts on the website.
- Clearing your browser data removes your votes, notes and batches.
