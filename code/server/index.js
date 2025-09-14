import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import maitenanceRoute from "./routes/maintenance-route.js";
import inventoryRoute from "./routes/inventory-route.js";
import salesRoute from "./routes/sales-route.js";
import { dbConnection } from "./database/connection.js";

dotenv.config();
dbConnection();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.get("/", () => {
  console.log("hellow");
});

app.use("/api/maintenance", maitenanceRoute);
app.use("/api/inventory", inventoryRoute);
app.use("/api/sales", salesRoute);

const PORT = process.env.PORT | 5001;
app.listen(PORT, () => {
  console.log(`Running on Port ${PORT}`);
});
