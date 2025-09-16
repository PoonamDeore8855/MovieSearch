import React, { useState } from "react";

function MovieSearch() {
  const [query, setQuery] = useState("");
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setError("Please enter a movie name.");
      return;
    }

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=bc101634&t=${query}`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovie(data);
        setError("");
      } else {
        setError("Movie not found!");
        setMovie(null);
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong!");
    }
  };

  return (
    <div className="movie-app">
      <h1>Movie Search</h1>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Enter movie name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      {movie && (
        <div className="movie-card">
          <img src={movie.Poster} alt={movie.Title} />
          <div className="movie-info">
            <h2>
              {movie.Title} ({movie.Year})
            </h2>
            <p>
              <strong>Genre:</strong> {movie.Genre}
            </p>
            <p>
              <strong>Director:</strong> {movie.Director}
            </p>
            <p>
              <strong>Actors:</strong> {movie.Actors}
            </p>
            <p>
              <strong>Plot:</strong> {movie.Plot}
            </p>
            <p>
              <strong>IMDB Rating:</strong> {movie.imdbRating}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieSearch;
