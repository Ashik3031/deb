import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 4000),
  nodeEnv: process.env.NODE_ENV || "development",
  frontendOrigin: process.env.FRONTEND_ORIGIN || "http://localhost:3000",
  mongodbUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/debzero",
  jwtSecret:
    process.env.JWT_SECRET ||
    "debzero-local-development-secret-key-please-override-in-production",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  cookieSecure:
    process.env.COOKIE_SECURE === "true" ||
    process.env.NODE_ENV === "production",
};
