import { pool } from "../config/database.config.js";

export async function getAllUsers(req, res) {
    const { rows: data } = await pool.query(`SELECT * FROM users;`);

    res.status(200).json({
        status: 200,
        data: data,
    });
}

export async function createUser(req, res) {
    const { name, phone, email } = req.body;

    const { rows: data } = await pool.query(
        `
        INSERT INTO users(name, phone, email) VALUES ($1, $2, $3) RETURNING *;    
    `,
        [name, phone, email],
    );

    res.status(201).json({
        status: 201,
        data: data,
    });
}

export async function updateUser(req, res) {
    const { id } = req.params;
    const { name, email, phone } = req.body;

    await pool.query(
        `UPDATE users SET name = $1, phone = $2, email = $3 WHERE id = $4`,
        [name, phone, email, id],
    );

    res.status(200).json({
        status: 200,
        message: "updated",
    });
}

export async function deleteUser(req, res) {
    const { id } = req.params;

    await pool.query(`DELETE FROM users WHERE id = $1`, [id]);
    res.status(200).json({
        status: 200,
        message: "user deleted",
    });
}
