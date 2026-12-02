import { getPopularMovies } from "../app/lib/tmdb";

export default async function PopularMovies() {
  const data = await getPopularMovies();

  if (!data.results?.length) {
    return <p className="muted">Aucun film à afficher.</p>;
  }

  return (
    <ul>
      {data.results.map((movie: { id: number; title: string }) => (
        <li key={movie.id}>{movie.title}</li>
      ))}
    </ul>
  );
}