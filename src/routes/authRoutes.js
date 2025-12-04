const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Middleware de validation
const validateRegister = (req, res, next) => {
    const { username, email, password } = req.body;
    
    if (!username || !email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Tous les champs sont requis'
        });
    }
    
    if (password.length < 6) {
        return res.status(400).json({
            success: false,
            message: 'Le mot de passe doit contenir au moins 6 caractères'
        });
    }
    
    next();
};

const validateLogin = (req, res, next) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Email et mot de passe sont requis'
        });
    }
    
    next();
};

// Routes
router.post('/register', validateRegister, authController.register);
router.post('/login', validateLogin, authController.login);

module.exports = router;