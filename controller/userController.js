const User = require("../models/user.models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// 1. REGISTER
exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        await newUser.save();
        res.json({ message: "Usuario registrado correctamente" });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: "El email ya está registrado" });
        }
        res.status(500).json({ error: error.message });
    }
};

// 2. LOGIN
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Credenciales inválidas" });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Credenciales inválidas" });
        }

        // Create token
        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET || 'secretkey',
            { expiresIn: '1h' }
        );

        res.json({ message: 'Login exitoso', token, username: user.username });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. FORGOT PASSWORD (REAL EMAIL)
const nodemailer = require('nodemailer');

exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });

        // Security: Don't reveal if user exists or not, but for this demo we will check
        if (!user) {
            return res.status(400).json({ message: "No existe cuenta con este email" });
        }

        // Configure Transporter (Gmail or generic SMTP)
        // Uses environment variables for security
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.log('[MOCK EMAIL] Missing EMAIL credentials in .env');
            return res.json({ message: "Simulación: Correo enviado (Configura .env para real)" });
        }

        const transporter = nodemailer.createTransport({
            service: 'gmail', // Can be changed to 'hotmail', 'yahoo', etc.
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS // App Password for Gmail
            }
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Recuperación de Contraseña - BitCook',
            text: `Hola ${user.username},\n\nPara recuperar tu contraseña, por favor contacta al soporte o usa este enlace simulado: http://localhost:4200/reset-password?token=123456\n\nSaludos,\nEquipo BitCook`
        };

        await transporter.sendMail(mailOptions);
        res.json({ message: "Correo de recuperación enviado exitosamente" });

    } catch (error) {
        console.error("Email error:", error);
        res.status(500).json({ message: "Error al enviar el correo (Revisa tus credenciales SMTP)" });
    }
};

// 4. PERFIL
exports.obtenerPerfil = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener perfil' });
    }
};
