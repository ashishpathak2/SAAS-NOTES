import express from "express";
import auth from "../middleware/auth.js";
import { upgradePlan } from "../controllers/tenantController.js";

const router = express.Router();

router.post("/:slug/upgrade", auth, upgradePlan);

export default router;
