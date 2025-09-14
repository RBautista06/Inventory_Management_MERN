import mongoose from "mongoose";

const SalesSchema = new mongoose.Schema({
  inventory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Inventory",
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  totalSales: {
    type: Number,
    required: true,
  },
  dateTendered: {
    type: Date,
    default: Date.now,
  },
});

export const Sales = mongoose.model("Sales", SalesSchema);
