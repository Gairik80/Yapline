import jwt from "jsonwebtoken";
import { ENV } from "./env.js"; // Import the ENV object from env.js

export const generateToken = (userID, res) => {
    const { JWT_SECRET } = ENV; // Access JWT_SECRET from the ENV object
    if (!JWT_SECRET) {
        throw new Error("JWT_SECRET is not defined in the environment variables");
    }

    const token = jwt.sign({ id: userID }, ENV.JWT_SECRET, {
        expiresIn: "7d",
    });

    res.cookie("jwt", token, {
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
        httpOnly: true, // prevents XSS attacks; cross-site scripting
        sameSite: "strict", // prevents CSRF attacks
        secure: ENV.NODE_ENV === "development"? false : true, // ensures the cookie is sent over HTTPS in production
    });
};    