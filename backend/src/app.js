import cors from "cors";
import express from "express";

import authRoutes from "./routes/authRoutes.js";
import indicatorRoutes from "./routes/indicatorRoutes.js";
import marketRoutes from "./routes/marketRoutes.js";
import tradingRoutes from "./routes/tradingRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/data-accessor", marketRoutes);
app.use("/api/indicator-api", indicatorRoutes);
app.use("/api", tradingRoutes);
app.use("/", marketRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.method} ${req.originalUrl} was not found.`,
    },
  });
});

app.use((err, _req, res, _next) => {
  const status = err.statusCode || 500;

  res.status(status).json({
    error: {
      code: err.code || "INTERNAL_SERVER_ERROR",
      message: err.message || "Unexpected server error.",
    },
  });
});

export default app;
