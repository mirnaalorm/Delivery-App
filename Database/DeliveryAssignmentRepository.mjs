import Database from "./Database.mjs"; // imports the singleton Database to access the shared connection pool

export default class DeliveryAssignmentRepository {
  #database; // private field to hold the Database instance

  constructor() {
    this.#database = Database.getInstance(); // fetches the singleton — never creates a new connection pool
  }

  // CREATE
  async createAssignment(assignmentId, orderId, courierId, status) {
    await this.#database.query(
      `INSERT INTO DeliveryAssignment(assignmentId, orderId, courierId, status)
       VALUES (?, ?, ?, ?)`,
      [assignmentId, orderId, courierId, status],
    );
  }

  // READ
  async findByOrderId(orderId) {
    const [rows] = await this.#database.query(
      `SELECT * FROM DeliveryAssignment WHERE orderId = ?`,
      [orderId],
    );

    if (rows.length === 0) return null;
    return rows[0];
  }

  async findByCourierId(courierId) {
    const [rows] = await this.#database.query(
      `SELECT * FROM DeliveryAssignment WHERE courierId = ?`,
      [courierId],
    );

    return rows;
  }

  // UPDATE
  async updateStatus(assignmentId, status) {
    await this.#database.query(
      `UPDATE DeliveryAssignment
       SET status = ?
       WHERE assignmentId = ?`,
      [status, assignmentId],
    );

    await this.#database.query(
      `UPDATE \`Order\`
       SET status = ?
       WHERE orderId = (
         SELECT orderId
         FROM DeliveryAssignment
         WHERE assignmentId = ?
       )`,
      [status, assignmentId],
    );
  }

  // DELETE
  async deleteAssignment(assignmentId) {
    await this.#database.query(
      `DELETE FROM DeliveryAssignment WHERE assignmentId = ?`,
      [assignmentId],
    );
  }
}