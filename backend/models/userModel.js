import db from "../database/database.js";

const createUser = (user) => {
    const stmt = db.prepare(`
        INSERT INTO users
        (first_name, last_name, email, password)
        VALUES (?, ?, ?, ?)
    `);

    return stmt.run(user.first_name, user.last_name, user.email, user.password);
};

const findByEmail = (email) => {
    const stmt = db.prepare(`
        SELECT *
        FROM users
        WHERE email = ?
    `);

    return stmt.get(email);
};

const getAllUsers = () => {
    const stmt = db.prepare(`
        SELECT *
        FROM users
    `);

    return stmt.all();
};

const findById = (id) => {
    const stmt = db.prepare(`
        SELECT id, first_name, last_name, email, created_at
        FROM users
        WHERE id = ?
    `);

    return stmt.get(id);
};

export default {
    createUser,
    findByEmail,
    getAllUsers,
    findById,
};
