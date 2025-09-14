import express from "express";
import {
  addInventory,
  fetchInventory,
} from "../controllers/inventory-controller.js";

const router = express.Router();

router.get("/item", fetchInventory);
router.patch("/item/:id", addInventory);

export default router;
