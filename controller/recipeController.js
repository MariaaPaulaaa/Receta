const Recipe = require("../models/recipe.models");

// Create a new recipe (Pending by default)
exports.createRecipe = async (req, res) => {
    try {
        const { title, description, ingredients, steps, category, imageUrl } = req.body;

        // Defaults to 'pending'
        const newRecipe = new Recipe({
            title,
            description,
            ingredients,
            steps,
            category,
            imageUrl,
            user: req.user ? req.user.id : null // Only if authenticated
        });

        await newRecipe.save();
        res.json({ message: "Recipe submitted for review!", recipe: newRecipe });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get all Approved recipes (with optional category filter)
exports.getRecipes = async (req, res) => {
    try {
        const { category } = req.query;
        let query = { status: 'approved' };

        if (category && category !== 'All') {
            query.category = category;
        }

        const recipes = await Recipe.find(query);
        res.json(recipes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get Single Recipe by ID
exports.getRecipeById = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) return res.status(404).json({ message: "Recipe not found" });
        res.json(recipe);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get Pending recipes (Admin use)
exports.getPendingRecipes = async (req, res) => {
    try {
        const recipes = await Recipe.find({ status: 'pending' });
        res.json(recipes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Approve a recipe
exports.approveRecipe = async (req, res) => {
    try {
        const { id } = req.params;
        const recipe = await Recipe.findByIdAndUpdate(id, { status: 'approved' }, { new: true });
        res.json({ message: "Recipe approved", recipe });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
