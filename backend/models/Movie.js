const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    year: { type: String, required: true },
    genre: { type: String, required: true },
    director: String,
    actors: String,
    plot: String,
    poster: String,
    imdbRating: String,
    imdbID: { type: String, unique: true, sparse: true },
    video: { type: String, required: false }, // Optional
    createdAt: { type: Date, default: Date.now }
}, { collection: 'Movie' });

module.exports = mongoose.model("Movie", movieSchema);
