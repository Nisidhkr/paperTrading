import { Router } from "express";

import {
  createOrder,
  getAccountSummary,
  getLeaderboardRows,
  getPositions,
  getTrades,
  resetTrainingAccount,
} from "../controllers/tradingController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/orders", protect, createOrder);
router.get("/positions", protect, getPositions);
router.get("/trades", protect, getTrades);
router.get("/account", protect, getAccountSummary);
router.post("/account/reset", protect, resetTrainingAccount);
router.get("/leaderboard", getLeaderboardRows);

export default router;
