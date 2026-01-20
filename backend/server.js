const express = require("express");
const cors = require("cors");
const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Connection Error:", err));

// Routes
const movieRoutes = require("./routes/movieRoutes");
const userRoutes = require("./routes/userRoutes");

app.use("/api/movies", movieRoutes);
app.use("/api/users", userRoutes);
// Use movie routes for streaming as well, or keep it separate if preferred, 
// but the controller handles it now. We mapped it in movieRoutes as /stream/:filename
// So client should call /api/movies/stream/:filename

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Backend running on port ${PORT}`)
);
