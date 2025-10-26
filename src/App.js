import React, { useState, useEffect } from 'react';
import { getMovies } from './services/movieService';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import MovieList from './components/MovieList';



function App() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('');
  const [rating, setRating] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getMovies(query, genre, rating);
      setMovies(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div className="App" style={{ padding: "20px", textAlign: "center" }}>
      <h1>🎬 Movie Explorer</h1>
      <SearchBar query={query} setQuery={setQuery} onSearch={fetchMovies} />
      <FilterBar 
        genre={genre} 
        setGenre={setGenre} 
        rating={rating} 
        setRating={setRating} 
        onFilter={fetchMovies}
      />

      {loading && <p>Loading movies...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && <MovieList movies={movies} />}
    </div>
  );
}

export default App;