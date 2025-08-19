import { ClientError, globalError } from "shokhijakhon-error-handler";
import User from "../model/User.js";
import { JwtService } from "../lib/jwt.js";
import { HashService } from "../lib/hash.js";
import { registerValidator } from "../utils/validator.js";
import { emailService } from "../utils/emailService.js";
import { logger } from "../lib/winston.js";

export default {
    REGISTER: async function (req, res) {
        try {
            let newUser = req.body;
            let validate = registerValidator.validateAsync(newUser, {abortEarly: false});
            if(validate.error) throw new ClientError(validate.error.message, 400);
            let checkUser = await User.findOne({email: newUser.email});
            if(checkUser) throw new ClientError("User already exists", 400);
            newUser.password = await HashService.hashPassword(newUser.password);
            let otp = Array.from({length: 6}, () => Math.floor(Math.random() * 10)).join("");
            let otpTime = Date.now() + 60000;
            await emailService(newUser.email, otp);
            logger.warn(`Passcode is sent to email=${newUser.email}, time=${new Date(Date.now()).toLocaleString()}`);
            let insertUser = await User.insertOne({...newUser, otp, otpTime});
            logger.warn(`User successfully added to database`, `email=${newUser.email}`, `time: ${new Date(Date.now()).toLocaleString()}`)
            return res.status(201).json({message: "User successfully registered. Please, enter the passcode from your email", status: 201, id: insertUser._id})
        } catch(err){
            return globalError(err, res)
        }
    },
    VERIFY: async function (req, res) {
        try{
            let {email, otp} = req.body;
            let checkUser = await User.findOne({email});
            if (!checkUser) throw new ClientError("User not found", 404);
            if (checkUser.isVerified) throw new ClientError("Bad request", 400);
            let currentTime = Date.now();
            if (currentTime > checkUser.otpTime) {
                await User.findOneAndUpdate({email}, {otp: null});
                throw new ClientError("This passcode is expired", 400);
            }
            if (otp !== checkUser.otp) throw new ClientError("Invalid passcode", 400);
            await User.findOneAndUpdate({email}, {isVerified: true});
            // let token = JwtService.createToken({user_id: checkUser._id, userAgent: req.headers["user-agent"]});
            // res.cookie("token", token);
            return res.json({message: "Passcode successfully verified"});
        }catch(err) {
            return globalError(err, res)
        }
    },
    RESEND_PASSWORD: async function (req, res) {
        let user = req.body;
        let checkUser = await User.findOne({email: user.email});
        if(!checkUser) throw new ClientError("User not found", 400);
        let otp = Array.from({length: 6}, () => Math.floor(Math.random() * 10)).join("");
        let otpTime = Date.now() + 60000;
        await emailService(user.email, otp);
        await User.findOneAndUpdate({email: user.email}, {otp: otp, otpTime: otpTime});
        return res.json({message: "Passcode requested again", status: 200})
    },
    LOGIN: async function (req, res) {
        try {
            let user = req.body;
            let findUser = await User.findOne({email: user.email});
            if (!findUser) throw new ClientError("User not found", 404);
            let checkPassword = await HashService.comparePasswords(user.password, findUser.password);
            if (!checkPassword) throw new ClientError("User not found", 404);
            let payload = {user_id: findUser._id, userAgent: req.headers["user-agent"]};
            let accessToken = JwtService.createToken(payload, "15m");
            let refreshToken = JwtService.createToken(payload, "7d", true);
            res.cookie("accessToken", accessToken, {http: true, maxAge: (1000 * 60) * 15});
            res.cookie("refreshToken", refreshToken, {http: true, maxAge: (((1000 * 60) * 60) * 24) * 7});
            return res.json({message: "User successfully logged in", status: 200, accessToken});
        } catch(err) {
            return globalError(err, res)
        }
    },
    FORGOT_PASSWORD: async function (req, res) {
        try {
            let {email} = req.body;
            let findUser = await User.findOne({email});
            if(!findUser) throw new ClientError("User not found", 404);
            await User.updateOne({email}, {isVerified: false});
            let otp = Array.from({length: 6}, () => Math.floor(Math.random() * 10)).join("");
            let otpTime = Date.now() + 60000;
            await emailService(email, otp);
            await User.updateOne({email}, {otp, otpTime});
            return res.status(200).json({
                message: "Code has been sent, please check your email"
            })
        } catch(err) {
            return globalError(err, res)
        }
    },
    CHANGE_PASSWORD: async function(req, res) {
        try{
            let {email, new_password} = req.body;
            let findUser = await User.findOne({email});
            if(!findUser) throw new ClientError("User not found", 404);
            new_password = await HashService.hashPassword(new_password);
            await User.updateOne({email}, {password: new_password});
            return res.json({message: "Password successfully changed !"})
        } catch(err) {
            return globalError(err, res)
        }
    }
}