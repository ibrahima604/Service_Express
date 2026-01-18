const express = require('express');
const router = express.Router();
const UserController = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');
// Appliquer le middleware d'authentification à toutes les routes utilisateur
router.use(authMiddleware);
// Route pour récupérer tous les utilisateurs
router.get('/users', UserController.getAllUsers);
// Route pour récupérer un utilisateur par ID
router.get('/users/:id', UserController.getUserById);
// Route pour mettre à jour un utilisateur par ID
router.put('/users/:id', UserController.updateUserById);
// Route pour supprimer un utilisateur par ID
router.delete('/users/:id', UserController.deleteUserById);
module.exports = router;