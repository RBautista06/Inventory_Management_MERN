import { Inventory } from "../model/inventory.model.js";

export const fetchInventory = async (_, res) => {
  try {
    const inventory = await Inventory.find({})
      .populate("item")
      .sort({ dateAdded: -1 });
    return res.status(200).json({ success: true, inventory });
  } catch (error) {
    console.log("Error fetching Items: ", error);
    return res
      .status(500)
      .json({ success: false, message: "Error fetching Items" });
  }
};

export const addInventory = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;
    if (!quantity || quantity <= 0) {
      return res.status(404).json({
        success: false,
        message: "Quantity Required or Not less than 0",
      });
    }

    const inventory = await Inventory.findById(id);
    if (!inventory) {
      return res
        .status(404)
        .json({ success: false, message: "Inventory Item not Found" });
    }

    inventory.quantity += Number(quantity);
    inventory.dateAdded = Date.now();

    await inventory.save();

    const updatedInventory = await Inventory.findById(id).populate("item");
    return res.status(200).json({
      success: true,
      message: "Inventory updated successfully",
      inventory: updatedInventory,
    });
  } catch (error) {
    console.log("Error Adding Inventory Item", error);
    return res
      .status(500)
      .json({ success: false, message: "Error Adding Inventory Item" });
  }
};
