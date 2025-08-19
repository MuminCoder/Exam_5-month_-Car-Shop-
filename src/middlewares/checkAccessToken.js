import { ClientError, globalError } from "shokhijakhon-error-handler"
import { JwtService } from "../lib/jwt.js";
import User from "../model/User.js";

export const checkAccessToken = async (req, res, next) => {
    try {
        let accessToken = req.cookies.accessToken;
        if(!accessToken) throw new ClientError("Unauthorized", 401);
        let parseToken = JwtService.verifyToken(accessToken);
        let findUser = await User.findById(parseToken.user_id);
        if(!findUser) throw new ClientError("Unauthorized", 401);
        if(req.headers["user-agent"] !== parseToken.userAgent) throw new ClientError("Unauthorized", 401);
        req.user = parseToken;
        return next();
    } catch(err) {
        if (err.name === "TokenExpiredError") {
            return res.status(401).json({
                code: "TOKEN_EXPIRED",
                message: "Access token expired"
            });
        }
        return globalError(err, res);
    }
}