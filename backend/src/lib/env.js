import "dotenv/config";

export const ENV = {
    PORT: process.env.PORT || 3000,
    MONGODB_URI: process.env.MONGODB_URI,
    NODE_ENV: process.env.NODE_ENV,
    JWT_SECRET: process.env.JWT_SECRET,

    //RESEND_API_KEY: process.env.RESEND_API_KEY || "your_resend_api_key",
    //EMAIL_FROM: process.env.RESEND_FROM_EMAIL || "noreply@chudchat.com",
    //EMAIL_FROM_NAME: process.env.RESEND_FROM_NAME || "The Chud",

    //CLIENT_URL: process.env.CLIENT_URL || "http://localhost:5173"
    COULDINARY_CLOUD_NAME: process.env.COULDINARY_CLOUD_NAME,
    COULDINARY_API_KEY: process.env.COULDINARY_API_KEY,
    COULDINARY_API_SECRET: process.env.COULDINARY_API_SECRET,

    ARCJET_KEY: process.env.ARCJET_KEY,
    ARCJET_ENV: process.env.ARCJET_ENVIRONMENT
}