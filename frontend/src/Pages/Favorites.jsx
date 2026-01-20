import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await fetch("http://localhost:5000/api/users/favorites", {
          headers: { "x-auth-token": token }
        });
        const data = await res.json();
        setFavorites(data);
      } catch (err) {
        console.error("Error fetching favorites:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  if (loading) return <div className="text-white p-10">Loading favorites...</div>;

  return (
    <div className="p-10 min-h-screen bg-black text-white">
      <h1 className="text-3xl font-bold mb-6 text-red-600">❤️ Your Favorites</h1>

      {favorites.length === 0 ? (
        <p className="text-gray-400">No favorites yet. Go add some movies!</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {favorites.map(movie => (
            <Link to={`/movies/${movie.imdbID || movie._id}`} key={movie._id} className="block group">
              <div className="relative overflow-hidden rounded-lg">
                  <img 
                    src={movie.poster && movie.poster !== "N/A" ? movie.poster : "https://via.placeholder.com/300x450"} 
                    alt={movie.title}
                    className="w-full h-auto transform group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-red-600 font-bold border border-red-600 px-4 py-2 rounded">View Details</span>
                  </div>
              </div>
              <h3 className="mt-2 text-lg font-bold group-hover:text-red-500 transition-colors">{movie.title}</h3>
              <p className="text-sm text-gray-500">{movie.year}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
