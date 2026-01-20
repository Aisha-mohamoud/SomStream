const Movie = require("../models/Movie");
const path = require("path");
const fs = require("fs");

exports.getMovies = async (req, res) => {
    try {
        const { term } = req.query;
        let query = {};
        if (term) {
            query = { $or: [{ title: { $regex: term, $options: "i" } }, { genre: { $regex: term, $options: "i" } }] };
        }
        const movies = await Movie.find(query);
        res.json(movies);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findOne({
            $or: [
                { _id: mongoose.isValidObjectId(req.params.id) ? req.params.id : null },
                { imdbID: req.params.id } // Fallback for OMDB IDs if mixed
            ]
        });

        // If not found by ID, try simpler lookup or return 404
        // Note: For now, we assume standard Mongo IDs or whatever we seed
        const foundMovie = await Movie.findById(req.params.id);
        if (!foundMovie) return res.status(404).json({ message: "Movie not found" });
        res.json(foundMovie);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.streamVideo = (req, res) => {
    const filePath = path.join(__dirname, "../videos", req.params.filename);

    if (!fs.existsSync(filePath)) {
        return res.status(404).send("Video file not found");
    }

    const stat = fs.statSync(filePath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
        const chunksize = (end - start) + 1;
        const file = fs.createReadStream(filePath, { start, end });
        const head = {
            "Content-Range": `bytes ${start}-${end}/${fileSize}`,
            "Accept-Ranges": "bytes",
            "Content-Length": chunksize,
            "Content-Type": "video/mp4",
        };
        res.writeHead(206, head);
        file.pipe(res);
    } else {
        const head = {
            "Content-Length": fileSize,
            "Content-Type": "video/mp4",
        };
        res.writeHead(200, head);
        fs.createReadStream(filePath).pipe(res);
    }
};

exports.createMovie = async (req, res) => {
    try {
        const newMovie = new Movie(req.body);
        await newMovie.save();
        res.status(201).json(newMovie);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
