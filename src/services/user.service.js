import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

import userModel from "../models/user.model.js";

const generateToken = (information) => {
    const token = jwt.sign({ userId: information }, process.env.JWT_SECRET_KEY, { expiresIn: "1h" });
    return token;
}

export const checkCredentials = async (credentials) => {
    const { email } = credentials;
    const isUserAvailable = await userModel.findOne({ email });
    if (!isUserAvailable) {
        return {
            success: false,
            message: "User Doesn't Exists."
        };
    }
    const isPasswordMatched = await bcryptjs.compare(credentials.password, isUserAvailable.password);
    if (!isPasswordMatched) {
        return {
            success: false,
            message: "Incorrect Credentials."
        }
    }
    const token = generateToken(isUserAvailable._id);
    return {
        success: true,
        message: "User Logged In Successfully.",
        token,
        user: {
            username: isUserAvailable.username,
            email: isUserAvailable.email,
            role: isUserAvailable.role
        }
    }
}

export const addNewUser = async (userDetails) => {
    const { email } = userDetails;
    const isUserAvailable = await userModel.findOne({ email });
    if (isUserAvailable) {
        return {
            success: false,
            message: "User Exists."
        }
    }
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(userDetails.password, salt);
    userDetails.password = hashedPassword;
    const newUser = await userModel.create(userDetails);
    const token = generateToken(newUser._id);
    return {
        success: true,
        message: "New User Registered.",
        token,
        user: {
            username: newUser.username,
            email: newUser.email,
            role: newUser.role
        }
    }
}