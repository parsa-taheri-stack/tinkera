import jwt from 'jsonwebtoken';
import environment from '../config/environment.js';

async function signJwt(user) {
    const refreshToken = await jwt.sign(user, environment.jwt, {
        expiresIn: '30m',
    });
    const accessToken = await jwt.sign(user, environment.jwt, {
        expiresIn: '30d',
    });

    return { refreshToken, accessToken };
}

async function verifyJwt(token) {
    const user = await jwt.verify(token, environment.jwt);
    return user;
}
export { signJwt, verifyJwt };
