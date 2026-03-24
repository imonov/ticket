import { pool } from "../config/database.config.js";

export async function getAllConcerts(req, res) {
    const { rows: data } = await pool.query(`SELECT * FROM concerts;`);

    res.status(200).json({
        status: 200,
        data: data,
    });
}

export async function createConcert(req, res) {
    const { name, date, size, location } = req.body;

    const { rows: data } = await pool.query(
        `
        INSERT INTO concerts(name, date, size, location) VALUES ($1, $2, $3, $4);    
    `,
        [name, date, size, location],
    );

    res.status(201).json({
        status: 201,
        message: "concert created",
    });
}

export async function updateConcert(req, res) {
    const { id } = req.params;
    const { name, date, size, location } = req.body;

    await pool.query(
        `UPDATE concerts SET name = $1, date = $2, size = $3, location = $4 WHERE id = $5`,
        [name, date, size, location, id],
    );

    res.status(200).json({
        status: 200,
        message: "updated",
    });
}

export async function deleteConcert(req, res) {
    const { id } = req.params;

    await pool.query(`DELETE FROM concerts WHERE id = $1`, [id]);
    res.status(200).json({
        status: 200,
        message: "concert deleted",
    });
}
