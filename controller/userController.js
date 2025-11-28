const User = require("../models/user.models");


exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        

        const newUser = new User({
            username,
            email,
            password
        });

        await newUser.save();
        res.json({ message: "Usuario registrado correctamente" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

        const isMatch = await compare(password, user.password);

        if (!isMatch) return res.status(400).json({ message: "Contraseña incorrecta" });


        res.json({ message: "Login exitoso" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


exports.saveRecipe = async (req, res) => {
    try {
        const { recipe } = req.body;
        const userId = req.user.id;

        const user = await User.findById(userId);
        user.recipes.push(recipe);
        await user.save();

        res.json({ message: "Receta guardada", recipes: user.recipes });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
