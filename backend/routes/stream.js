// backend/routes/stream.js
const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

router.get("/:filename", (req, res) => {
  const videoPath = path.join(__dirname, "../videos", req.params.filename);
  const stat = fs.statSync(videoPath);

  res.writeHead(200, {
    "Content-Type": "video/mp4",
    "Content-Length": stat.size,
  });

  fs.createReadStream(videoPath).pipe(res);
});

module.exports = router;
