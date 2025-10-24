import React, { useEffect, useState } from "react";
import "./SearchResults.css";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
function SearchResults() {
  
  const [movies, setMovies] = useState([]);
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const searchQuery = params.get("search");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=b0e50dcb&s=${searchQuery}`
        );
        const data = await response.json();
        console.log(data.Search)
        if (data.Search) {
          // Fetch individual ratings (OMDb 's' response doesn't include rating)
          const detailedData = await Promise.all(
            data.Search.map(async (movie) => {
              const res = await fetch(
                `https://www.omdbapi.com/?apikey=b0e50dcb&i=${movie.imdbID}`
              );
              return res.json();
            })
          );
          setMovies(detailedData);
        } else {
          setMovies([]);
        }
      } catch (error) {
        console.error("API Error:", error);
      }
    };
    if (searchQuery) {
      fetchMovies();
    }
  }, [searchQuery]);

  return (
    <div className="results-container">
      <h2 className="results-title">
        Search Results for <span>{searchQuery}</span>
      </h2>

      <div className="movie-grid">
        {movies.length > 0 ? (
          movies.map((movie, index) => (
            <div key={index} className="movie-card">
              <div className="poster-wrapper">
                <img
                  src={
                    movie.Poster !== "N/A"
                      ? movie.Poster
                      : "https://via.placeholder.com/300x450?text=No+Image"
                  }
                  alt={movie.Title}
                />
                <div className="poster-overlay">
                  <Link to={`/details/${movie.imdbID}`}><button>View Details</button></Link>
                  
                  
                </div>
              </div>

              <div className="movie-info">
                <h3 className="movie-title">{movie.Title}</h3>
                <p className="movie-type">
                  {movie.Type ? movie.Type.toUpperCase() : "UNKNOWN"}
                </p>
                <p className="movie-rating">
                  ⭐ {movie.imdbRating !== "N/A" ? movie.imdbRating : "Not Rated"}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">Fetching....</p>
        )}
      </div>
    </div>
  );
}

export default SearchResults;
