const Service = require('../models/Service.');
class ServiceController {
    static async createService(req, res, next) {
        try {
            const service = await Service.create(req.body);
            res.status(201).json({ success: true, data: service });
        } catch (err) {
            next(err);
        }           
    }
    static async getAllServices(req, res, next) {
        try {
            const services = await Service.findAll();
            res.json({ success: true, data: services });
        } catch (err) {
            next(err);
        }
    }   
    static async getServiceById(req, res, next) {
        try {
            const service = await Service.findById(req.params.id);
            if (!service) {
                return res.status(404).json({ success: false, message: 'Service non trouvé' });
            }   
            res.json({ success: true, data: service });
        } catch (err) {
            next(err);
        }
    }
    static async updateServiceById(req, res, next) {
        try {
            await Service.update(req.params.id, req.body);
            res.json({ success: true, message: 'Service mis à jour avec succès' });
        }
        catch (err) {
            next(err);
        }
    }
    static async deleteServiceById(req, res, next) {
        try {
            await Service.delete(req.params.id);
            res.json({ success: true, message: 'Service supprimé avec succès' });
        }
        catch (err) {
            next(err);
        }
    }
}
module.exports = ServiceController;