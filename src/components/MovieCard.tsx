import React from 'react';
import type { MovieData } from '../types/movie';

interface MovieCardProps {
  movie: MovieData;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <div className="movie-card">
      {movie.Poster !== 'N/A' && (
        <img src={movie.Poster} alt={movie.Title} className="movie-poster" />
      )}
      <div className="movie-details">
        <h2>{movie.Title}</h2>
        <p><strong>Рік випуска:</strong> {movie.Year}</p>
        <p><strong>Рейтинг IMDb:</strong>  {movie.imdbRating}</p>
        <p><strong>Тривалість:</strong> {movie.Runtime}</p>
        <p><strong>Режиссер:</strong> {movie.Director}</p>
        <p><strong>Актерский склад:</strong> {movie.Actors}</p>
        <p className="movie-plot"><strong>Короткий опис:</strong> {movie.Plot}</p>
      </div>
    </div>
  );
};