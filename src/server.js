const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const authRoutes = require('./routes/authRoutes');
require('dotenv').config();

// Initialiser l'application Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connexion à la base de données
connectDB();

// Routes
app.use('/api/auth', authRoutes);

// Route de test
app.get('/', (req, res) => {
    res.json({
        message: 'Serveur d\'authentification fonctionnel',
        endpoints: {
            inscription: 'POST /api/auth/register',
            connexion: 'POST /api/auth/login'
        }
    });
});

// Route de santé
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Serveur en cours d\'exécution',
        timestamp: new Date().toISOString()
    });
});

// Gestion des routes non trouvées
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route non trouvée'
    });
});

// Port d'écoute
const PORT = process.env.PORT || 3000;

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(` Serveur démarré sur le port ${PORT}`);
    console.log(` Inscription: http://localhost:${PORT}/api/auth/register`);
    console.log(`🔐 Connexion: http://localhost:${PORT}/api/auth/login`);
    console.log(` Health check: http://localhost:${PORT}/health`);
});
//npm install express mongoose bcryptjs jsonwebtoken dotenv cors
//npm install --save-dev nodemon