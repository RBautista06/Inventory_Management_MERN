import { Inventory } from "../model/inventory.model.js";
import { Sales } from "../model/sales.model.js";

export const addSales = async (req, res) => {
  try {
    const { id } = req.params;
    const { saleQuantity } = req.body;

    if (!saleQuantity || saleQuantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "Quantity is required and must be greater than 0",
      });
    }

    const inventory = await Inventory.findById(id).populate("item");
    if (!inventory) {
      return res
        .status(404)
        .json({ success: false, message: "Inventory Item Not Found" });
    }

    if (inventory.quantity < saleQuantity) {
      return res
        .status(400)
        .json({ success: false, message: "Not enough stock available" });
    }
    // update inventory
    inventory.quantity -= saleQuantity;
    await inventory.save();

    //calculate totalsales
    const totalSales = inventory.item.price * saleQuantity;

    //save the new sale
    const sale = new Sales({
      inventory: inventory._id,
      quantity: saleQuantity,
      totalSales,
    });
    await sale.save();

    return res.status(200).json({
      success: true,
      message: "Sale recorded successfully",
      sale,
      inventory,
    });
  } catch (error) {
    console.log("Error Adding Sales", error);
    return res
      .status(500)
      .json({ success: false, message: "Error Adding Sale" });
  }
};

export const getSales = async (_, res) => {
  try {
    //populate the response data with the data from collection
    const sales = await Sales.find({})
      .populate({
        path: "inventory",
        populate: {
          path: "item",
          model: "Item",
        },
      })
      .sort({ dateTendered: -1 });
    return res.status(200).json({ success: true, sales });
  } catch (error) {
    console.log("Error fetching Sales", error);
    return res
      .status(500)
      .json({ success: false, message: "Error fetching Sales" });
  }
};
