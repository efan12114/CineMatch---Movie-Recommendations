# CineMatch - Movie Recommendation App

A premium movie discovery platform built with React, Express, and Tailwind CSS.

## Features

- **Trending Movies**: Browse the latest popular films fetched from TMDB.
- **Dynamic Details**: View rich information including cast, runtime, and overview for any movie.
- **Favorites System**: Save your favorite movies to a personal list that persists across sessions.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop viewing.
- **Modern UI**: Built with a "glassmorphism" aesthetic and smooth animations using `motion`.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Lucide React, Motion.
- **Backend**: Express (Node.js) acting as an API proxy for security.
- **API**: The Movie Database (TMDB).
- **State**: React Context API & LocalStorage.

## Setup Instructions

1. **Environment Variables**:
   - Create a `.env` file based on `.env.example`.
   - Get a TMDB API Key from [themoviedb.org](https://www.themoviedb.org/settings/api).
   - Set `TMDB_API_KEY=your_api_key_here`.

2. **Installation**:
   ```bash
   npm install
   ```

3. **Development**:
   ```bash
   npm run dev
   ```

4. **Build**:
   ```bash
   npm run build
   ```

## Deployment

This app is configured for deployment on platforms like Netlify or Cloud Run.

### Netlify Deployment

1. Connect your GitHub repository to Netlify.
2. Set the build command to `npm run build`.
3. Set the publish directory to `dist`.
4. Add your `TMDB_API_KEY` to the Netlify environment variables.

## Git Workflow

1. `git init`
2. `git add .`
3. `git commit -m "feat: initial movie recommendation app setup"`
4. `git remote add origin https://github.com/USERNAME/REPO_NAME.git`
5. `git push -u origin main`
