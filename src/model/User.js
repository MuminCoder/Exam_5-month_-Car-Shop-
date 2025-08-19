import { Schema, model } from "mongoose";

const userSchema = new Schema({
    firstname: {
        type: String,
        trim: true,
        required: true,
    },
    lastname: {
        type: String,
        trim: true,
        required: true,
    },
    age: {
        type: Number,
        required: true,
        min: [18, "The user has to be at least 18 y.o."]
    },
    gender: {
        type: String,
        trim: true,
        required: true,
    },
    username: {
        type: String,
        trim: true,
        required: true,
        toLowerCase: true
    },
    email: {
        type: String,
        trim: true,
        required: true,
        pattern: [/^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i, "Email is invalid !"],
        unique: [true, "This email has already been registered, before !"]  
    },
    password: {
        type: String,
        trim: true,
        required: true,
        minLength: [8, "The password has to be at least 8 characters !"]
    },
    otp: {
        type: String,
        required: false,
        trim: true
    },
    otpTime: {
        type: String,
        required: true,
        trim: true
    },
    isVerified: {
        type: Boolean,
        required: false,
        default: false
    }
}, {
    versionKey: false,
    timestamps: true
})

export default model("users", userSchema);