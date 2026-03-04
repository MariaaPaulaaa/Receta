const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");
const recipeController = require("../controller/recipeController");
const verificarToken = require('../middleware/authMiddleware');

// Auth Routes
router.post("/register", userController.register);
router.post("/login", userController.login);
router.post("/forgot-password", userController.forgotPassword);
router.get('/perfil', verificarToken, userController.obtenerPerfil);

// Recipe Routes
router.get("/recipes", recipeController.getRecipes); // Public, gets approved
router.get("/recipes/:id", recipeController.getRecipeById); // Public
router.post("/recipes/submit", verificarToken, recipeController.createRecipe); // Protected
router.get("/recipes/pending", verificarToken, recipeController.getPendingRecipes); // Protected (maybe admin)
router.put("/recipes/:id/approve", verificarToken, recipeController.approveRecipe); // Protected (maybe admin)

module.exports = router;
