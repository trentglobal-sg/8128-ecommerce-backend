const userData = require('../data/userData');
const bcrypt = require('bcrypt');

async function getUserByEmail(email) {
    return await userData.getUserByEmail(email);
}

async function getUserById(id) {
    const marketingPreferences = await userData.getUserMarketingPreferencesById(id);
    // marketingPreferences will be an array of objects:
    // [
    //  { user_id: 1, preference_id: 99}
    //]
    // but what we want is an array of preference_id => [99]
    const marketingPreferenceIDs = marketingPreferences.map(p => String(p.preference_id));
    const user = await userData.getUserById(id);
    // create a new key in the user object to store the marketingPreferenceIDs
    user.marketingPreferences = marketingPreferenceIDs;
    return user;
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
    if (await checkifUserExists(user.email)){
        throw new Error("This email is already in user");
    }
    const hashedPassword = await bcrypt.hash(user.password, 10);

    return await userData.createUser({
        ...user, password: hashedPassword
    });
}

async function updateUser(userId, modifiedUserData) {

    if (await checkifUserExists(modifiedUserData.email)) {
        const userWithThatEmail = await getUserByEmail(modifiedUserData.email);
        if (userId !== userWithThatEmail.id) {
            throw ("Email already in use by another user")
        }
    }
    await userData.updateUser(userId, modifiedUserData)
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

async function checkifUserExists(email) {
    const existingUser = await userData.getUserByEmail(email);
    if (existingUser) {
        return true;
    }
    return false;
}

module.exports = {
    getUserByEmail, getUserById, createUser, loginUser, updateUser
}