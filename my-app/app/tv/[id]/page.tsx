import { notFound } from "next/navigation";
import Image from "next/image";
import { getTv, MovieNotFoundError } from "../../lib/tmdb";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TvDetailsPage({ params }: PageProps) {
  const { id } = await params;

  let tv;
  try {
    tv = await getTv(id);
  } catch (e) {
    if (e instanceof MovieNotFoundError) notFound();
    throw e;
  }
  console.log(tv);
  return (
    <div className="movie-details">
      <h1>{tv.original_name}</h1>
      {tv.poster_path && (
        <img
          src={`https://image.tmdb.org/t/p/w500${tv.poster_path}`}
          alt={`Affiche de ${tv.title}`}
        />
      )}
      <p>{tv.overview}</p>
      <p>Date de sortie : {tv.release_date}</p>
      <p>Note : {tv.vote_average.toFixed(1)}/10</p>
    </div>
  );
}