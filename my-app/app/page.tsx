import Movies from '../components/movies';
import Series from '../components/series';
import { getPopularMovies, getPopularTv } from './lib/tmdb';

export default async function MoviesPage() {
  const [movies, tv] = await Promise.all([
    getPopularMovies(),
    getPopularTv(),
  ]);

  return (
    <div>
      <h1>Films</h1>
      <Movies movies={movies.results} />
      <h1>Séries</h1>
      <Series series={tv.results} />
    </div>
  );
}