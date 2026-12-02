import "server-only";
import { cache } from "react";

const TMDB_API_URL = "https://api.themoviedb.org/3";

const headers = {
  accept: "application/json",
  Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
};

async function tmdbFetch(path: string) {
  const res = await fetch(`${TMDB_API_URL}${path}?language=fr-FR`, {
    headers,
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