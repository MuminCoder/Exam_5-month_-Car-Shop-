import jwt from "jsonwebtoken";
const { sign, verify } = jwt;

export const JwtService = {
    createToken: (payload, expiresIn, privateToken = false) => sign(payload, privateToken ? process.env.refreshSecretKey : process.env.mySecretTokenKey, {expiresIn}),
    verifyToken: (token, privateToken = false) => verify(token, privateToken ? process.env.refreshSecretKey : process.env.mySecretTokenKey)
}