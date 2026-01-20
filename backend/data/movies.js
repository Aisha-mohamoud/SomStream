const API_KEY = "5454e28f";
const BASE_URL = "http://www.omdbapi.com/";

export const searchMovies = async (query) => {
  const res = await fetch(`${BASE_URL}?s=${query}&apikey=${API_KEY}`);
  const data = await res.json();
  return data.Search || [];
};

export const getMovieDetails = async (id) => {
  const res = await fetch(`${BASE_URL}?i=${id}&apikey=${API_KEY}`);
  return res.json();
};
app.get("/api/movies", (req, res) => {
  res.json(movies);
});
app.use("/api/stream", require("./routes/stream"));