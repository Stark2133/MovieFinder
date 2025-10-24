import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./MovieDetails.css"; // 👈 CSS import

function MovieDetails() {
  const { id } = useParams(); // ✅ imdbID from URL
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchDetails() {
      const res = await fetch(`https://www.omdbapi.com/?apikey=b0e50dcb&i=${id}`);
      const data = await res.json();
      setMovie(data);
    }
    fetchDetails();
  }, [id]);

  if (!movie) return <p className="loading">Loading...</p>;

  return (
    <div className="movie-detail-page">
      <div
        className="banner"
        style={{
          backgroundImage: `url(${
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/800x600?text=No+Image"
          })`,
        }}
      >
        <div className="overlay"></div>
        <div className="movie-info">
          <h2>{movie.Title}</h2>
          <p className="meta">
            {movie.Year} • {movie.Genre} • {movie.Runtime}
          </p>
          <p className="rating">⭐ IMDb: {movie.imdbRating}</p>
          <p className="plot">{movie.Plot}</p>
          <div className="extra">
            <p><strong>Director:</strong> {movie.Director}</p>
            <p><strong>Actors:</strong> {movie.Actors}</p>
            <p><strong>Language:</strong> {movie.Language}</p>
            <p><strong>Country:</strong> {movie.Country}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
