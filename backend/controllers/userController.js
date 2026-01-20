const User = require("../models/User");
const Movie = require("../models/Movie");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "User already exists" });

        user = new User({ username, email, password });
        await user.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "secret_key_somstream_123", { expiresIn: "1h" });
        res.json({ token, user: { id: user._id, username: user.username, email: user.email } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid credentials" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "secret_key_somstream_123", { expiresIn: "1h" });
        res.json({ token, user: { id: user._id, username: user.username, email: user.email } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getFavorites = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate("favorites");
        res.json(user.favorites);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.addFavorite = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const { imdbID, title, poster, year, type, plot, genre, director, actors, runtime, imdbRating } = req.body; // Expect simplified movie data

        if (!imdbID) return res.status(400).json({ message: "Movie ID is required" });

        // 1. Check if movie exists in our DB
        let movie = await Movie.findOne({ imdbID });

        // 2. If not, create it
        if (!movie) {
            movie = new Movie({
                title,
                year,
                genre: genre || "Unknown",
                director: director || "Unknown",
                actors: actors || "Unknown",
                plot: plot || "No plot available",
                poster,
                imdbRating,
                imdbID,
                video: "" // No local video for OMDB movies
            });
            await movie.save();
        }

        // 3. Add to User favorites
        if (!user.favorites.includes(movie._id)) {
            user.favorites.push(movie._id);
            await user.save();
        }

        // Return populated favorites
        const populatedUser = await User.findById(req.user.id).populate("favorites");
        res.json(populatedUser.favorites);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
};
