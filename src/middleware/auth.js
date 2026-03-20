import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";

export const isUserAuthenticated = (req, res, next) => {
    if (!req.headers.token) {
        return res.status(404).json({
            success: false,
            message: "User is not authenticated."
        });
    }
    const information = jwt.verify(req.headers.token, process.env.JWT_SECRET_KEY);
    if (!information.userId) {
        return res.status(404).json({
            success: false,
            message: "User Id is not found."
        });
    }
    req.userId = information.userId;
    next();
}

export const fetchUserDetails = async (req, res, next) => {
    const { userId } = req;
    console.log(userId);
    const isUserFetched = await userModel.findOne({ _id: userId });
    console.log(isUserFetched);
    req.user = {
        username: isUserFetched.username,
    }
    next();
}