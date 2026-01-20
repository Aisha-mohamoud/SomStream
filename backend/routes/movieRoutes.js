const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController");

// Public routes
router.get("/", movieController.getMovies);
router.get("/:id", movieController.getMovieById);
router.get("/stream/:filename", movieController.streamVideo);

// Admin/Internal routes
router.post("/", movieController.createMovie);

module.exports = router;
