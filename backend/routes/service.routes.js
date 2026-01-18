const express = require('express');
const router = express.Router();
const ServiceController = require('../controllers/service.controller');
const authMiddleware = require('../middlewares/auth.middleware');
// Appliquer le middleware d'authentification à toutes les routes service
router.use(authMiddleware);
// Route pour créer un nouveau service
router.post('/services', ServiceController.createService);
// Route pour récupérer tous les services
router.get('/services', ServiceController.getAllServices);
// Route pour récupérer un service par ID
router.get('/services/:id', ServiceController.getServiceById);
// Route pour mettre à jour un service par ID
router.put('/services/:id', ServiceController.updateServiceById);
// Route pour supprimer un service par ID
router.delete('/services/:id', ServiceController.deleteServiceById);
module.exports = router;