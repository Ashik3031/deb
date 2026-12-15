import mongoose from "mongoose";
import { env } from "./env.js";

let mongoConnected = false;

export function isMongoConnected(): boolean {
  return mongoConnected && mongoose.connection.readyState === 1;
}

export async function connectDatabase(): Promise<void> {
  try {
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 2500,
    });
    mongoConnected = true;
    console.log(`[DebZero API] Connected to MongoDB (${env.mongodbUri})`);
  } catch (err) {
    mongoConnected = false;
    if (env.nodeEnv === "production") {
      console.error("[DebZero API] MongoDB connection required in production:", err);
      throw err;
    }
    console.warn(
      "[DebZero API] MongoDB not reachable locally; using local file persistence (.data/debzero-dev.json) for development."
    );
  }
}
