import { Constants } from '../config/constants.js';
import { newUser } from '../services/user.service.js';

async function register(_req, res) {
    const { name, username, email, phoneNumber, password } = _req.body;

    const { status, data } = await newUser(
        name,
        username,
        email,
        phoneNumber,
        password,
    );

    if (status == 'success') {
        res.status(Constants.HTTP_STATUS.OK).json({
            message: 'user created successfully',
            data: { name, username, email, phoneNumber },
        });
    } else {
        res.status(Constants.HTTP_STATUS.BAD_REQUEST).json({
            message: 'bad request',
            data: data,
        });
    }
}

export { register };
