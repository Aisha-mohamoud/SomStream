import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/omdb";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovie = async () => {
      setLoading(true);
      const data = await getMovieDetails(id);
      setMovie(data);
      setLoading(false);
    };
    loadMovie();
  }, [id]);

  if (loading || !movie) return (
    <div className="h-screen w-full flex justify-center items-center bg-black text-red-600">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-600 border-opacity-50"></div>
    </div>
  );

   const addToFavorites = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
          alert("Please login to add favorites!");
          return;
      }

      try {
          const res = await fetch("http://localhost:5000/api/users/favorites", {
              method: "POST",
              headers: {
                  "Content-Type": "application/json",
                  "x-auth-token": token
              },
              body: JSON.stringify({
                  imdbID: movie.imdbID,
                  title: movie.Title,
                  poster: movie.Poster,
                  year: movie.Year,
                  genre: movie.Genre,
                  director: movie.Director,
                  actors: movie.Actors,
                  plot: movie.Plot,
                  imdbRating: movie.imdbRating
              })
          });

          if (res.ok) {
              alert("Added to Favorites! ❤️");
          } else {
              const err = await res.json();
              alert(err.message || "Something went wrong");
          }
      } catch (error) {
          console.error(error);
          alert("Failed to add favorite");
      }
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
        {/* Backdrop for atmosphere */}
        <div 
            className="absolute inset-0 bg-cover bg-center blur-3xl opacity-30 scale-110" 
            style={{ backgroundImage: `url(${movie.Poster})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

        <div className="relative z-10 container mx-auto px-6 py-20 flex flex-col md:flex-row gap-10 items-center md:items-start">
            
            {/* Poster */}
            <div className="w-full max-w-sm shrink-0 shadow-2xl shadow-red-900/40 rounded-lg overflow-hidden transform hover:scale-105 transition-transform duration-500">
                <img
                    src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"}
                    className="w-full h-auto object-cover"
                    alt={movie.Title}
                />
            </div>

            {/* Content */}
            <div className="flex-grow space-y-6 text-center md:text-left">
                <div className="space-y-2">
                     <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">{movie.Title}</h1>
                     <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-gray-300">
                        <span className="border border-white/20 px-2 py-1 rounded text-sm">{movie.Rated}</span>
                        <span>{movie.Year}</span>
                        <span>{movie.Runtime}</span>
                        <span>{movie.Genre}</span>
                     </div>
                </div>

                <div className="flex items-center justify-center md:justify-start gap-2 text-yellow-500 text-xl font-bold">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    <span>{movie.imdbRating}</span>
                    <span className="text-gray-500 text-base font-normal">/ 10</span>
                </div>

                <p className="text-lg text-gray-300 leading-relaxed max-w-3xl">
                    {movie.Plot}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-400 border-t border-white/10 pt-6">
                    <div>
                        <span className="text-white font-semibold">Director:</span> {movie.Director}
                    </div>
                    <div>
                        <span className="text-white font-semibold">Writer:</span> {movie.Writer}
                    </div>
                    <div>
                         <span className="text-white font-semibold">Actors:</span> {movie.Actors}
                    </div>
                    <div>
                         <span className="text-white font-semibold">BoxOffice:</span> {movie.BoxOffice}
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button
                    className="bg-red-600 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/30 flex items-center justify-center gap-2"
                    onClick={() => alert("Playing Movie...")} // Placeholder for actual play
                    >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    Watch Movie
                    </button>
                    
                    <button
                    className="bg-white/10 text-white px-8 py-3 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
                    onClick={addToFavorites}
                    >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                    Add to Favorites
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};



export default MovieDetails;
