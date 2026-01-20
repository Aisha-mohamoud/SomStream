const API_KEY = "e6fc264e";
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {
  const res = await fetch(`${BASE_URL}?s=${query}&apikey=${API_KEY}`);
  const data = await res.json();
  return data.Search || [];
};


// Movie details (Details page)
export const getMovieDetails = async (imdbID) => {
  const res = await fetch(
    `${BASE_URL}?i=${imdbID}&apikey=${API_KEY}`
  );
  return res.json();
};
