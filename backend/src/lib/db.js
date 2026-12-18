import mongoose from "mongoose";
import { ENV } from "./env.js"; // Import the ENV object from env.js

export const connectDB = async () => {
    try {
        const { MONGODB_URI } = ENV; // Access MONGODB_URI from the ENV object
        if (!MONGODB_URI) {
            throw new Error("MONGODB_URI is not defined in the environment variables");
        }

        const conn = await mongoose.connect(MONGODB_URI);
        console.log("MongoDB connected", conn.connection.host);
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1); //1 means failure, 0 means success
    }
}   