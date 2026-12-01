const userData = require('../data/userData');
const bcrypt = require('bcrypt');

async function getUserByEmail(email) {
    return await userData.getUserByEmail(email);
}

async function getUserById(id) {
    return await userData.getUserById(id);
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
 * }} user 
 * @returns 
 */
async function createUser(user) {
    const existingUser = await userData.getUserByEmail(user.email);
    if (existingUser) {
        throw new Error("Email already in use");
    }
    const hashedPassword = await bcrypt.hash(user.password, 10);

    return await userData.createUser({
        ...user, password: hashedPassword
    });
}

async function loginUser(email, password) {
    const user = await userData.getUserByEmail(email.trim());
    console.log("user=>", user);
    if (!user) {
        throw new Error("Invalid email or password")
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
        throw new Error("Invalid email or password");
    }
    return user;
}

module.exports = {
    getUserByEmail, getUserById, createUser, loginUser
}