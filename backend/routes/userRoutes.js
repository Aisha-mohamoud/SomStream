const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

// Auth
router.post("/register", userController.register);
router.post("/login", userController.login);

// Protected
router.get("/favorites", authMiddleware, userController.getFavorites);
router.post("/favorites", authMiddleware, userController.addFavorite);

module.exports = router;
