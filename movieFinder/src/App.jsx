import "./App.css";
import MovieDetails from "./pages/MovieDetails";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from "react-router-dom";
import SearchResults from "./pages/SearchResult";
import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <div className="background">
              <div className="overlay"></div>
              <div className="container">
                <h1>
                  You can Search Any <span>Movie Here</span>
                </h1>
                <div className="input-box">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    type="text"
                    placeholder="Search movies or anime..."
                  />
                   <Link to={`/results?search=${encodeURIComponent(input)}`}>
                    <button>🔍</button>
                  </Link>
                </div>
              </div>
            </div>
          }
        />
        <Route path="/results" element={<SearchResults />} />
        <Route path="/details/:id" element={<MovieDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
