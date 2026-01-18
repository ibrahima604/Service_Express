const pool = require('../config/database');
class User {
    static async getAll() {
        const [rows] = await pool.query('SELECT * FROM users');
        return rows;
    }
    static async getById(id) {
        const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
        return rows[0];
    }
    static async updateById(id, data) {
        const { name, email } = data;
        await pool.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id]);
    }
    static async deleteById(id) {
        await pool.query('DELETE FROM users WHERE id = ?', [id]);
    }
}
module.exports = User;