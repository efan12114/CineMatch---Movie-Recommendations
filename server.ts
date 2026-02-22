import express from "express";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

const MOCK_MOVIES = [
  {
    id: 1,
    title: "Interstellar",
    overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    poster_path: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80",
    release_date: "2014-11-05",
    vote_average: 8.4,
    runtime: 169,
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    genres: [{ id: 1, name: "Sci-Fi" }, { id: 2, name: "Drama" }],
    credits: {
      cast: [
        { id: 1, name: "Matthew McConaughey", character: "Cooper", profile_path: "" },
        { id: 2, name: "Anne Hathaway", character: "Brand", profile_path: "" }
      ]
    }
  },
  {
    id: 2,
    title: "Inception",
    overview: "Cobb, a skilled thief who steals secrets from deep within the subconscious during the dream state, is offered a chance at redemption.",
    poster_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1500673922987-e212871fec22?auto=format&fit=crop&w=1920&q=80",
    release_date: "2010-07-15",
    vote_average: 8.3,
    runtime: 148,
    tagline: "Your mind is the scene of the crime.",
    genres: [{ id: 1, name: "Action" }, { id: 3, name: "Sci-Fi" }],
    credits: {
      cast: [
        { id: 3, name: "Leonardo DiCaprio", character: "Cobb", profile_path: "" },
        { id: 4, name: "Joseph Gordon-Levitt", character: "Arthur", profile_path: "" }
      ]
    }
  },
  {
    id: 3,
    title: "The Dark Knight",
    overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets.",
    poster_path: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=1920&q=80",
    release_date: "2008-07-16",
    vote_average: 8.5,
    runtime: 152,
    tagline: "Welcome to a world without rules.",
    genres: [{ id: 4, name: "Drama" }, { id: 5, name: "Action" }],
    credits: {
      cast: [
        { id: 5, name: "Christian Bale", character: "Bruce Wayne", profile_path: "" },
        { id: 6, name: "Heath Ledger", character: "Joker", profile_path: "" }
      ]
    }
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API routes
  app.get("/api/movies/trending", async (req, res) => {
    const apiKey = process.env.TMDB_API_KEY;
    
    if (!apiKey || apiKey === "" || apiKey === "MY_TMDB_API_KEY") {
      return res.json({ results: MOCK_MOVIES, is_demo: true });
    }

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/trending/movie/day?api_key=${apiKey}`
      );
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return res.json({ 
          results: MOCK_MOVIES, 
          is_demo: true, 
          warning: errorData.status_message || `TMDB API error: ${response.statusText}` 
        });
      }

      const data = await response.json();
      res.json({ ...data, is_demo: false });
    } catch (error) {
      console.error("Trending fetch error:", error);
      res.json({ results: MOCK_MOVIES, is_demo: true, error: "Connection failed, showing demo data." });
    }
  });

  app.get("/api/movies/:id", async (req, res) => {
    const apiKey = process.env.TMDB_API_KEY;
    const { id } = req.params;

    const mockMovie = MOCK_MOVIES.find(m => m.id.toString() === id);
    if (mockMovie || !apiKey || apiKey === "" || apiKey === "MY_TMDB_API_KEY") {
      if (mockMovie) return res.json(mockMovie);
      if (!apiKey || apiKey === "" || apiKey === "MY_TMDB_API_KEY") {
        return res.status(404).json({ error: "Movie not found in demo database. Please add an API key for full access." });
      }
    }

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&append_to_response=videos,credits`
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return res.status(response.status).json({ 
          error: errorData.status_message || `TMDB API error: ${response.statusText}` 
        });
      }

      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Details fetch error:", error);
      res.status(500).json({ error: "Failed to fetch movie details" });
    }
  });

  app.get("/api/movies/search", async (req, res) => {
    const apiKey = process.env.TMDB_API_KEY;
    const { query } = req.query;

    if (!apiKey || apiKey === "" || apiKey === "MY_TMDB_API_KEY") {
      const filtered = MOCK_MOVIES.filter(m => 
        m.title.toLowerCase().includes(query?.toString().toLowerCase() || "")
      );
      return res.json({ results: filtered, is_demo: true });
    }

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${query}`
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return res.status(response.status).json({ 
          error: errorData.status_message || `TMDB API error: ${response.statusText}` 
        });
      }

      const data = await response.json();
      res.json({ ...data, is_demo: false });
    } catch (error) {
      console.error("Search error:", error);
      res.status(500).json({ error: "Failed to search movies" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
