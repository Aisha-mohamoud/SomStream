const mongoose = require("mongoose");
const Movie = require("./models/Movie");
require("dotenv").config();

const movies = [
    {
        title: "Somali Hero",
        year: "2024",
        genre: "Action",
        director: "Ahmed Director",
        actors: "Ali, Farah",
        plot: "A powerful Somali action drama.",
        poster: "https://via.placeholder.com/300x450?text=Somali+Hero", // Placeholder or local path
        imdbRating: "8.5",
        video: "hero.mp4"
    },
    {
        title: "Qaran Love",
        year: "2023",
        genre: "Romance",
        director: "Layla Director",
        actors: "Hassan, Amina",
        plot: "A romantic Somali story.",
        poster: "https://via.placeholder.com/300x450?text=Qaran+Love",
        imdbRating: "9.0",
        video: "love.mp4"
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB...");

        // Clear existing movies to avoid duplicates
        await Movie.deleteMany({});

        await Movie.insertMany(movies);
        console.log("Movies seeded!");

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
