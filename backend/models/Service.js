const pool = require("../config/database");

class Service {
  static async create(data) {
    // INSERT INTO services (...)
  }

  static async findAll() {
    // SELECT * FROM services
  }

  static async findById(id) {
    // SELECT * FROM services WHERE id = ?
  }

  static async update(id, data) {
    // UPDATE services SET ... WHERE id = ?
  }

  static async delete(id) {
    // DELETE FROM services WHERE id = ?
  }
}

module.exports = Service;
