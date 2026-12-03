import "server-only";
import { cache } from "react";

const TMDB_API_URL = "https://api.themoviedb.org/3";
const apiKey = process.env.TMDB_API_KEY;

async function tmdbFetch(path: string) {
  const res = await fetch(`${TMDB_API_URL}${path}?api_key=${apiKey}&language=fr-FR`, {
    next: { revalidate: 3600 },
  });
  if (res.status === 404) throw new MovieNotFoundError();
  if (!res.ok) throw new Error(`TMDB a répondu ${res.status}`);
  return res.json();
}

export class MovieNotFoundError extends Error {}

export const getMovie = cache((id: string) => tmdbFetch(`/movie/${id}`));
export const getTv = cache((id: string) => tmdbFetch(`/tv/${id}`));
export const getPopularMovies = cache(() => tmdbFetch("/movie/popular"));
export const getPopularTv = cache(() => tmdbFetch("/tv/popular"));