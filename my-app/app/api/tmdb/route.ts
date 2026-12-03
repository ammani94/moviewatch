import { NextResponse } from "next/server";

export async function POST() {
  const apiKey = process.env.TMDB_API_KEY;
  console.log("apiKey",apiKey);
  try {
    const response = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=fr-FR`, {});
    if (!response.ok) {
      throw new Error(`TMDB ${response.status}`);
    }
    
    const data = await response.json();
    console.log(data);
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Erreur API TMDB :", error);
    return NextResponse.json(
      { error: "Impossible de contacter l'API TMDB" },
      { status: 500 }
    );
  }
}