import { notFound } from "next/navigation";
import Image from "next/image";
import { getMovie, MovieNotFoundError } from "../../lib/tmdb";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function MovieDetailsPage({ params }: PageProps) {
  const { id } = await params;

  let movie;
  try {
    movie = await getMovie(id);
  } catch (e) {
    if (e instanceof MovieNotFoundError) notFound();
    throw e;
  }

  return (
    <div className="movie-details">
      <h1>{movie.title}</h1>
      {movie.poster_path && (
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={`Affiche de ${movie.title}`}
        />
      )}
      <p>{movie.overview}</p>
      <p>Date de sortie : {movie.release_date}</p>
      <p>Note : {movie.vote_average.toFixed(1)}/10</p>
    </div>
  );
}