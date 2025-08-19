import { globalError } from "shokhijakhon-error-handler"
import { JwtService } from "../lib/jwt.js";
import User from "../model/User.js";

export const checkToken = async function (req, res, next) {
    try {
        let token = req.cookies.token;
        if (!token) return res.redirect("/login");
        let parseToken = JwtService.verifyToken(token);
        let findUser = await User.findById(parseToken.user_id);
        if (!findUser) return res.redirect("/login");
        if (parseToken.userAgent !== req.headers["user-agent"]) return res.redirect("/login");
        return next();
    } catch(err) {
        return globalError(err, res)
    }
}