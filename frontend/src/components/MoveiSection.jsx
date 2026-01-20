import React, { useEffect, useState } from "react";
// import { getMovieById } from "../services/omdb";

const MoviesSection = () => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieById("tt3896198").then((data) => {
      setMovie(data);
    });
  }, []);

  if (!movie) return <p className="text-white">Loading...</p>;

  return (
    <section className="bg-black text-white px-8 py-10">
      <h2 className="text-2xl font-bold mb-6">{movie.Title}</h2>
      <img src={movie.Poster} alt={movie.Title} className="rounded mb-4" />
      <p>{movie.Plot}</p>
      <p className="mt-2 text-sm">{movie.Genre} | {movie.Year}</p>
    </section>
  );
};

export default MoviesSection;
