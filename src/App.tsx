import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchMovieByTitle } from './api/movieApi';
import { SearchForm } from './components/SearcForm';
import { MovieCard } from './components/MovieCard';
import './App.css';

export function App() {
  const [searchTitle, setSearchTitle] = useState<string>('');

  const { data: movie, isLoading, isError, error } = useQuery({
    queryKey: ['movie', searchTitle],
    queryFn: () => fetchMovieByTitle(searchTitle),
    enabled: Boolean(searchTitle),
  });

  return (
    <div className="app-container">
      <h1>Кінопошук</h1>

      <SearchForm onSearch={(title) => setSearchTitle(title)} isLoading={isLoading} />

      {isLoading && <div className="status-msg">Завтаженя фільма</div>}

      {isError && (
        <div className="status-msg error">
          Помилка: {error instanceof Error ? error.message : 'Щось пішло не так'}
        </div>
      )}

      {movie && !isLoading && <MovieCard movie={movie} />}
    </div>
  );
}

export default App;