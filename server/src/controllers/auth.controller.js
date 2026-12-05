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

    const cookieOptions = {
        httpOnly: true,
    };

    if (isPasswordMatch) {
        // gen new otp before login
        const newOtpCode =
            Math.floor(Math.random() * (99999 - 10000 + 1)) + 10000;
        user.otp = newOtpCode;
        user.verified = false;
        user.save();

        //make userinfo secure (no password and otp )
        const userInfo = user.toObject();
        delete userInfo.password;
        delete userInfo.otp;

        // generate tokens and set it into response
        const { refreshToken, accessToken } = await signJwt(userInfo);
        res.cookie('accessToken', accessToken, cookieOptions);
        res.cookie('refreshToken', refreshToken, cookieOptions);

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

async function otp(_req, res) {
    const { otp, username } = _req.body;
    const user = await findUser({ username });

    if ((user.otp == otp, typeof otp == Number)) {
        user.otp = null;
        user.verified = true;
        await user.save();
        res.status(Constants.HTTP_STATUS.OK).json({
            status: 'success',
            message: 'user otp verified successfull',
        });
    } else {
        res.status(Constants.HTTP_STATUS.UNAUTHORIZED).json({
            status: 'fail',
            message:
                'username or otp is not true , or maybe you trying hack us , do you ? ',
        });
    }
}

export { register, login, getMe, logout, otp };
