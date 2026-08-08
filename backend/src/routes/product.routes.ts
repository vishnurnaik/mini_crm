import { Router } from "express";
import {
  listProducts,
  createProduct,
  updateProduct
} from "../controllers/product.controller";

import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = Router();

router.use(authenticate);

router.get("/", listProducts);

router.post(
  "/",
  authorize("ADMIN", "WAREHOUSE"),
  createProduct
);

router.put(
  "/:id",
  authorize("ADMIN", "WAREHOUSE"),
  updateProduct
);

export default router;