import { useEffect, useState } from "react";
import { searchMovies, getMovieDetails } from "../services/omdb";
import { Link } from "react-router-dom";

const Home = () => {
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [moviesList, setMoviesList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load movies once
  useEffect(() => {
    const loadMovies = async () => {
      try {
        const movies = await searchMovies("marvel"); // broader appeal
        const validMovies = movies.filter(m => m.Poster && m.Poster !== "N/A");
        setMoviesList(validMovies);
        
        if (validMovies.length > 0) {
           // Fetch details for the first movie initially
           const firstMovie = await getMovieDetails(validMovies[0].imdbID);
           setFeaturedMovie(firstMovie);
        }
        setLoading(false);
      } catch (error) {
        console.error("Failed to load movies:", error);
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  // Rotate featured movie every 8 seconds for a relaxed pace
  useEffect(() => {
    if (moviesList.length === 0) return;

    const rotateMovie = async () => {
      const randomIndex = Math.floor(Math.random() * moviesList.length);
      const basicMovie = moviesList[randomIndex];

      try {
        const fullMovie = await getMovieDetails(basicMovie.imdbID);
        setFeaturedMovie(fullMovie);
      } catch (error) {
        console.error("Failed to load movie details:", error);
      }
    };

    const interval = setInterval(rotateMovie, 8000); 

    return () => clearInterval(interval);
  }, [moviesList]);

  if (loading) return (
    <div className="h-screen w-full flex justify-center items-center bg-black text-red-600">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-600 border-opacity-50"></div>
    </div>
  );

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        {featuredMovie && (
            <>
            <div
            className="absolute inset-0 bg-cover bg-center transition-all duration-1000 transform hover:scale-105"
            style={{
                backgroundImage: `url(${featuredMovie.Poster.replace("SX300", "SX1200")})`, // Try to get higher res if possible
            }}
            >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
            </div>

            <div className="relative z-10 flex flex-col justify-center h-full px-8 md:px-16 max-w-4xl pt-20">
            <span className="text-red-600 font-bold tracking-widest uppercase mb-4 animate-fadeIn">Featured Movie</span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg transition-all duration-500">
                {featuredMovie.Title}
            </h1>
            
            <div className="flex items-center space-x-4 text-sm md:text-base text-gray-300 mb-6">
                <span className="border border-gray-600 px-2 py-0.5 rounded text-xs">HD</span>
                <span>{featuredMovie.Year}</span>
                <span>{featuredMovie.Runtime}</span>
                <span className="flex items-center text-yellow-400">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    {featuredMovie.imdbRating}
                </span>
                <span>{featuredMovie.Genre}</span>
            </div>

            <p className="text-gray-300 text-lg md:text-xl mb-8 line-clamp-3 max-w-2xl drop-shadow-md">
                {featuredMovie.Plot}
            </p>

            <div className="flex space-x-4">
                <Link to={`/movies/${featuredMovie.imdbID}`}>
                <button className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-red-700 transition-all transform hover:scale-105 shadow-lg shadow-red-600/30 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    Watch Now
                </button>
                </Link>
                <button className="bg-white/10 backdrop-blur-md text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-white/20 transition-all border border-white/20">
                More Info
                </button>
            </div>
            </div>
            </>
        )}
      </div>

      {/* Trending Section */}
      <div className="px-8 md:px-16 py-12">
        <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold border-l-4 border-red-600 pl-4">Trending Now</h2>
            <Link to="/movies" className="text-red-500 hover:text-red-400 font-medium tracking-wide text-sm uppercase">View All</Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {moviesList.slice(0, 6).map((movie) => (
                <Link to={`/movies/${movie.imdbID}`} key={movie.imdbID} className="group relative">
                    <div className="relative aspect-[2/3] overflow-hidden rounded-xl shadow-lg bg-gray-900 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-red-900/20">
                        <img 
                            src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"} 
                            alt={movie.Title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute bottom-0 left-0 w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                             <h3 className="text-white font-bold text-sm truncate">{movie.Title}</h3>
                             <p className="text-red-500 text-xs">{movie.Year}</p>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
      </div>
      
       {/* Newsletter Section */}
       <div className="py-20 bg-gradient-to-b from-transparent to-gray-900 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
                <p className="text-gray-400 mb-8">Subscribe to our newsletter for the latest movie releases and exclusive content.</p>
                <div className="flex flex-col md:flex-row gap-4 justify-center max-w-lg mx-auto">
                    <input type="email" placeholder="Enter your email" className="bg-white/10 border border-white/20 rounded-full px-6 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 flex-grow" />
                    <button className="bg-red-600 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition-colors">Subscribe</button>
                </div>
            </div>
       </div>
    </div>
  );
};

export default Home;
