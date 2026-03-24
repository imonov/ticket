//     DROP TABLE IF EXISTS users;

import { pool } from "../config/database.config.js";

export const TABLE_SCHEMA = `
    -- DROP TABLE users;
    -- DROP TABLE concerts;
    -- DROP TABLE tariffs;
    -- DROP TABLE tickets;

    CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(128) NOT NULL,
        phone VARCHAR(9) NOT NULL,
        email VARCHAR(256),
        created_at TIMESTAMP DEFAULT NOW()
    );


    CREATE TABLE IF NOT EXISTS concerts(
        id SERIAL PRIMARY KEY,
        name VARCHAR(256) NOT NULL,
        date TIMESTAMP NOT NULL,
        size INT NOT NULL,
        location TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS tariffs (
        id SERIAL PRIMARY KEY,
        price INT NOT NULL,
        position VARCHAR(32) NOT NULL,
        concert_id INT REFERENCES concerts(id) 
    );

    CREATE TABLE IF NOT EXISTS tickets (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id),
        tariff_id INT REFERENCES tariffs(id),
        created_at TIMESTAMP DEFAULT NOW()
    );
`;

async function migrate() {
    try {
        await pool.query(TABLE_SCHEMA);
        console.log("All tables migrated");
    } catch (error) {
        console.log("MIgration error");
        console.log(error);
    }
}

await migrate();
