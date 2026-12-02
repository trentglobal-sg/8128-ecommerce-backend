const pool = require('../database')

async function getUserByEmail(email) {
    if (!email) {
        throw new Error("Invalid email");
    }
    const [rows] = await pool.execute(`SELECT * FROM users WHERE email = ?`, [email]);
    return rows[0];
}

async function getUserById(id) {
    if (!id) {
        throw new Error("Invalid user id");
    }
    const [rows] = await pool.execute(`SELECT * FROM users WHERE id = ?`, [id]);
    return rows[0];
}

async function getUserMarketingPreferencesById(id) {
    if (!id) {
        throw new Error("Invalid user id");
    }
    const [rows] = await pool.execute(`SELECT * FROM user_marketing_preferences
        WHERE user_id=?`, [id]);

    return rows;
}


/**
 * 
 * @param {{
 *  name: String,
 *  email: String,
 *  password: String,
 *  salutation: String,
 *  country: String,
 *  marketingPreferences: [{marketingPreferenceId:integer}]
 * }} param0 
 * @returns 
 */
async function createUser({ name, email, password, salutation, country, marketingPreferences }) {
    const connection = await pool.getConnection();
    try {
        // use a transaction if in a single route you make more than one change to the database
        // begin transaction
        await connection.beginTransaction();

        // step 1. create the user row
        const [userResult] = await connection.execute(`INSERT INTO users
            (name, email, password, salutation, country) VALUES (?,?,?,?,?)`,
            [name, email, password, salutation, country]);

        // after mysql2 performs an insert, it will return a result, and the result.insertId will the primary key of the new row
        const newUserId = userResult.insertId;

        // step 2. create the row in the join table
        for (let marketingPreferenceId of marketingPreferences) {
            await connection.execute(`INSERT INTO 
                    user_marketing_preferences (user_id, preference_id) 
                     VALUES (?, ?)`, [newUserId, marketingPreferenceId]);
        }

        // finalize changes to the database
        await connection.commit();
        return newUserId;
    } catch (e) {
        // if there is an error before we can commit, we will roll back the changes
        await connection.rollback();
    } finally {
        await connection.release();
    }
}

async function updateUser(id, { name, email, salutation, country, marketingPreferences }) {

    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        await connection.execute(
            `UPDATE users SET name=?, email=?, salutation=?, country=?
                WHERE id=?
            `, [name, email, salutation, country, id]
        )

        // delete all the marketing preferences for the user
        await connection.execute("DELETE FROM user_marketing_preferences WHERE user_id=?", [id]);

        // re-add the marketing preferences according to the form
        for (let marketingPreferenceId of marketingPreferences) {
            await connection.execute(`INSERT INTO 
                    user_marketing_preferences (user_id, preference_id) 
                     VALUES (?, ?)`, [id, marketingPreferenceId]);
        }


        await connection.commit();

    } catch (e) {
        await connection.rollback();
        throw (e);
    } finally {
        connection.release();
    }

}

module.exports = {
    getUserByEmail,
    getUserById,
    createUser,
    updateUser,
    getUserMarketingPreferencesById
}