import { useEffect, useState } from 'react';

export default function App() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/movies`, { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Backend unavailable'); return response.json(); })
      .then(data => setMovies(data))
      .catch(err => { if (err.name !== 'AbortError') setError(err.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);
  return <main><h1>Movie Collection</h1><p>Movies from our Flask API</p>
    {loading && <p>Loading movies...</p>}
    {error && <p role="alert">Unable to load movies: {error}</p>}
    {!loading && !error && <ul>{movies.map(movie => <li key={movie.id}><strong>{movie.title}</strong> ({movie.year})</li>)}</ul>}
  </main>;
}
