import "dotenv/config";

export const ENV = {
    PORT: process.env.PORT || 3000,
    MONGODB_URI: process.env.MONGODB_URI,
    NODE_ENV: process.env.NODE_ENV,
    JWT_SECRET: process.env.JWT_SECRET,

    //RESEND_API_KEY: process.env.RESEND_API_KEY || "your_resend_api_key",
    //EMAIL_FROM: process.env.RESEND_FROM_EMAIL || "noreply@chudchat.com",
    //EMAIL_FROM_NAME: process.env.RESEND_FROM_NAME || "The Chud",

    CLIENT_URL: process.env.CLIENT_URL,
    
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,

    ARCJET_KEY: process.env.ARCJET_KEY,
    ARCJET_ENV: process.env.ARCJET_ENVIRONMENT
}