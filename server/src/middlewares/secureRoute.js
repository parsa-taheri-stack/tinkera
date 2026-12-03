import { verifyJwt } from '../utils/jwt.js';
import { Constants } from '../config/constants.js';

async function secureRoute(_req, res, next) {
    const token = _req.cookies?.accessToken;

    if (token) {
        const user = await verifyJwt(token);
        _req.user = user;
        next();
    } else {
        res.status(Constants.HTTP_STATUS.FORBIDDEN).json({
            status: 'fail',
            data: '403_FORBIDDEN',
        });
    }
}

export default secureRoute;
