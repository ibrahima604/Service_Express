const User = require('../models/User');
class UserController {
    static async getAllUsers(req, res, next) {
        try {
            const users = await User.getAll();
            res.json({ success: true, data: users });
        } catch (err) {
            next(err);
        }
    }
    static async getUserById(req, res, next) {
        try {
            const user = await User.getById(req.params.id);
            if (!user) {
                return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });
            }
            res.json({ success: true, data: user });
        } catch (err) {
            next(err);
        }
    }
    static async updateUserById(req, res, next) {
        try {
            await User.updateById(req.params.id, req.body);
            res.json({ success: true, message: 'Utilisateur mis à jour avec succès' });
        } catch (err) {
            next(err);
        }
    }
    static async deleteUserById(req, res, next) {
        try {
            await User.deleteById(req.params.id);
            res.json({ success: true, message: 'Utilisateur supprimé avec succès' });
        }
        catch (err) {
            next(err);
        }
    }
}
module.exports = UserController;