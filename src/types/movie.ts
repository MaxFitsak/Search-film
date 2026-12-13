export interface MovieData {
  Title: string;
  Year: string;
  imdbRating: string;
  Runtime: string;
  Director: string;
  Actors: string;
  Plot: string;
  Poster: string;
  Response: 'True' | 'False';
  Error?: string;
}