import express from "express";

import { addSales, getSales } from "../controllers/sales-controller.js";

const router = express.Router();

router.post("/addSale/:id", addSales);
router.get("/getSales", getSales);

export default router;
