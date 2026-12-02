import User from '../models/user.model.js';

async function newUser(name, username, email, phoneNumber, password) {
    try {
        const user = await User.create({
            name,
            username,
            email,
            phoneNumber,
            password,
        }).then((user) => user);
        console.log(user);
        return { status: 'success', data: user };
    } catch (err) {
        return { status: 'false', data: err.message };
    }
}

export { newUser };
