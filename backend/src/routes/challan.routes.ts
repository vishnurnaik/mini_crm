import { Router } from "express";

import {
  createChallan,
  listChallans
} from "../controllers/challan.controller";

import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = Router();

router.use(authenticate);

router.get("/", listChallans);

router.post(
  "/",
  authorize("ADMIN", "SALES"),
  createChallan
);

export default router;