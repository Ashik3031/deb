import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import { env } from "./config/env.js";
import { connectDatabase, isMongoConnected } from "./config/db.js";
import { ensureDemoAccount } from "./services/seedDemo.js";
import authRoutes from "./routes/auth.js";
import casesRoutes from "./routes/cases.js";
import notificationsRoutes from "./routes/notifications.js";
import enquiriesRoutes from "./routes/enquiries.js";

const app = express();

app.set("trust proxy", 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

app.use(
  cors({
    origin: env.frontendOrigin.split(",").map((s) => s.trim()),
    credentials: true,
  })
);

app.use(express.json({ limit: "256kb" }));
app.use(cookieParser());

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please wait a few minutes and try again." },
});

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many enquiry submissions. Please try again shortly." },
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "debzero-api",
    database: isMongoConnected() ? "mongodb" : "local-dev-store",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/cases", casesRoutes);
app.use("/api/notifications", notificationsRoutes);
app.use("/api/enquiries", enquiryLimiter, enquiriesRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "API route not found." });
});

app.use(
  (
    err: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error("[DebZero API Error]", err);
    res.status(500).json({
      error: "An unexpected server error occurred. Please try again.",
    });
  }
);

async function start() {
  await connectDatabase();
  await ensureDemoAccount();
  app.listen(env.port, () => {
    console.log(`[DebZero API] Listening on http://localhost:${env.port}`);
  });
}

start().catch((err) => {
  console.error("[DebZero API] Fatal startup error:", err);
  process.exit(1);
});
