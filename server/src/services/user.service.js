import Users from '../models/user.model.js';

async function newUser(name, username, email, phoneNumber, password) {
    try {
        const user = await Users.create({
            name,
            username,
            email,
            phoneNumber,
            password,
        }).then((user) => user);

        return { status: 'success', data: user };
    } catch (err) {
        return { status: 'false', data: err.message };
    }
}

async function findUser(data) {
    const user = await Users.findOne(data);
    return user;
}

export { newUser, findUser };
