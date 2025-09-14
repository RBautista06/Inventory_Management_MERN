import express from "express";
import {
  itemPatchValidationSchema,
  itemValidationSchema,
} from "../utils/itemValidation.js";
import {
  addProduct,
  deleteProduct,
  fetchProducts,
  patchProduct,
} from "../controllers/maintenance-controller.js";

const router = express.Router();

router.get("/item", fetchProducts);
router.post("/item", itemValidationSchema, addProduct);
router.patch("/item/:id", itemPatchValidationSchema, patchProduct);
router.delete("/item/:id", deleteProduct);

export default router;
