import { Constants } from '../config/constants.js';
import { newUser, findUser } from '../services/user.service.js';
import { signJwt, verifyJwt } from '../utils/jwt.js';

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

async function login(_req, res) {
    const { username, email, password } = _req.body;
    const data = username ? { username } : { email };

    const user = await findUser(data);
    let isPasswordMatch = false;

    if (user) {
        isPasswordMatch = await user.comparePassword(password);
    } else {
        return res.status(Constants.HTTP_STATUS.UNAUTHORIZED).json({
            status: 'fail',
            message: 'user does not exist',
        });
    }

    const userInfo = user.toObject();
    delete userInfo.password;
    delete userInfo.otp;

    const cookieOptions = {
        httpOnly: true,
    };

    const { refreshToken, accessToken } = await signJwt(userInfo);

    res.cookie('accessToken', accessToken, cookieOptions);
    res.cookie('refreshToken', refreshToken, cookieOptions);

    if (isPasswordMatch) {
        res.status(Constants.HTTP_STATUS.OK).json({
            status: 'success',
            data: { userInfo },
        });
    } else {
        res.status(Constants.HTTP_STATUS.UNAUTHORIZED).json({
            status: 'fail',
            message: 'username or password is not true',
        });
    }
}

async function getMe(_req, res) {
    const user = _req.user;
    res.status(Constants.HTTP_STATUS.OK).json(user);
}

async function logout(_req, res) {
    res.clearCookie('accessToken', 'refreshToken');
    res.status(Constants.HTTP_STATUS.OK).json({
        status: 'success',
        message: 'logout succesfully',
    });
}

export { register, login, getMe, logout };
