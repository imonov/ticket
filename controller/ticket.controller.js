import { pool } from "../config/database.config.js";

export async function getAllTickets(req, res) {
    const { rows: data } = await pool.query(`SELECT * FROM tickets;`);

    res.status(200).json({
        status: 200,
        data: data,
    });
}

export async function createNewTicket(req, res) {
    const { user_id, tariff_id } = req.body;

    await pool.query(
        `INSERT INTO tickets (user_id, tariff_id) VALUES ($1, $2);`,
        [user_id, tariff_id],
    );

    res.status(201).json({
        status: 201,
    });
}

export async function updateTicket(req, res) {
    const { id } = req.params;
    const { user_id, tariff_id } = req.body;

    await pool.query(
        `UPDATE tickets SET user_id = $1, tariff_id = $2 WHERE id = $3;`,
        [user_id, tariff_id, id],
    );

    res.status(200).json({
        status: 200,
        message: "updated",
    });
}

export async function deleteTicket(req, res) {
    const { id } = req.params;
    await pool.query(`DELETE FROM tickets WHERE id = $1;`, [id]);

    res.status(200).json({
        status: 200,
        message: "deleted",
    });
}
