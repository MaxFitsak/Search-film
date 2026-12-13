import axios from 'axios';
import type { MovieData } from '../types/movie';

// ВСТАВЬ СЮДА СВОЙ КЛЮЧ С OMDBAPI.COM
const API_KEY = '76c9b839';
const BASE_URL = 'https://www.omdbapi.com/';

export const fetchMovieByTitle = async (title: string): Promise<MovieData> => {
  const response = await axios.get<MovieData>(BASE_URL, {
    params: {
      t: title,
      apikey: API_KEY,
      plot: 'short', 
    },
  });

  if (response.data.Response === 'False') {
    throw new Error(response.data.Error || 'Фильм не найден');
  }

  return response.data;
};