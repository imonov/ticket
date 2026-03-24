import { pool } from "../config/database.config.js";

export async function getAllTariffs(req, res) {
    const { rows: data } = await pool.query(`SELECT * FROM tariffs;`);

    res.status(200).json({
        status: 200,
        data: data,
    });
}

export async function createNewTariff(req, res) {
    const { price, position, concert_id } = req.body;

    const { rows: data } = await pool.query(
        `
        INSERT INTO tariffs (price, position, concert_id)
        VALUES ($1, $2, $3);`,
        [price, position, concert_id],
    );

    res.status(201).json({
        status: 201,
    });
}

export async function updateTariff(req, res) {
    const { id } = req.params;
    const { price, position, concert_id } = req.body;

    await pool.query(
        `UPDATE tariffs SET price = $1, position = $2, concert_id = $3 WHERE id = $4`,
        [price, position, concert_id, id],
    );

    res.status(200).json({
        status: 200,
        message: "updated",
    });
}

export async function deleteTariff(req, res) {
    const { id } = req.params;

    await pool.query(`DELETE FROM tariffs WHERE id = $1;`, [id]);

    res.status(200).json({
        status: 200,
        message: "deleted",
    });
}
