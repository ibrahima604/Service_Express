const express = require('express');
const routes = express.Router();
const AdminController = require('../controllers/admin.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const adminMiddleware = require('../middlewares/admin.middleware');
// Appliquer le middleware d'authentification à toutes les routes admin
routes.use(authMiddleware);
// Appliquer le middleware de vérification d'administrateur à toutes les routes admin
routes.use(adminMiddleware);
// Route pour créer un nouvel administrateur
routes.post('/admins', AdminController.createAdmin);
// Route pour récupérer tous les administrateurs
routes.get('/admins', AdminController.getAllAdmins);
// Route pour récupérer un administrateur par ID
routes.get('/admins/:id', AdminController.getAdminById);
// Route pour mettre à jour un administrateur par ID
routes.put('/admins/:id', AdminController.updateAdminById);
// Route pour supprimer un administrateur par ID
routes.delete('/admins/:id', AdminController.deleteAdminById);
module.exports = routes;