import { Router } from "express";
import {
  listCustomers,
  createCustomer,
  updateCustomer,
  customerDetails,
  createFollowUp
} from "../controllers/customer.controller";

import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = Router();

router.use(authenticate);

router.get("/", listCustomers);

router.post(
  "/",
  authorize("ADMIN", "SALES"),
  createCustomer
);

router.get("/:id", customerDetails);

router.put(
  "/:id",
  authorize("ADMIN", "SALES"),
  updateCustomer
);

router.post(
  "/:id/follow-ups",
  authorize("ADMIN", "SALES"),
  createFollowUp
);

export default router;