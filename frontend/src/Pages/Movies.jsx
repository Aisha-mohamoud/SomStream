import { useEffect, useState } from "react";
import { searchMovies } from "../services/omdb";
import { Link } from "react-router-dom";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("action");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      const results = await searchMovies(searchTerm);
      if (results) {
        setMovies(results);
      }
      setLoading(false);
    };
    loadMovies();
  }, [searchTerm]);

  return (
    <div className="bg-black min-h-screen text-white pt-24 px-8 md:px-16">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold border-l-4 border-red-600 pl-4">Explore Movies</h1>
        <div className="relative">
            <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..." 
                className="bg-gray-900 border border-gray-700 text-white rounded-full px-4 py-2 focus:outline-none focus:border-red-600 transition-colors w-64"
            />
            <svg className="w-5 h-5 absolute right-3 top-2.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
      </div>

      {loading ? (
        <div className="h-64 flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {movies.map(movie => (
            <Link to={`/movies/${movie.imdbID}`} key={movie.imdbID} className="group">
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-red-900/20">
                <div className="relative aspect-[2/3] overflow-hidden">
                    <img
                        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"}
                        alt={movie.Title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <span className="bg-red-600 text-white px-4 py-2 rounded-full font-bold">Details</span>
                    </div>
                </div>
                <div className="p-4">
                    <h3 className="font-bold text-lg truncate mb-1 text-gray-100">{movie.Title}</h3>
                    <div className="flex justify-between items-center text-sm text-gray-400">
                        <span>{movie.Year}</span>
                        <span className="capitalize">{movie.Type}</span>
                    </div>
                </div>
                </div>
            </Link>
            ))}
        </div>
      )}
    </div>
  );
};

export default Movies;
