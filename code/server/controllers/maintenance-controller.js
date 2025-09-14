import { matchedData, validationResult } from "express-validator";
import { Item } from "../model/item.model.js";
import { Inventory } from "../model/inventory.model.js";

export const fetchProducts = async (_, res) => {
  try {
    const items = await Item.find({}).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, items });
  } catch (error) {
    console.log("Error fetching Items: ", error);
    return res
      .status(500)
      .json({ success: false, message: "Error fetching Items" });
  }
};

export const addProduct = async (req, res) => {
  // get the validation result
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const errorMessage = result.array().map((err) => err.msg);
    return res.status(400).json({ success: false, message: errorMessage });
  }
  // extract the validated data
  const { name, price } = matchedData(req);
  try {
    // check if it already exist cancel it it exist
    const isItemExist = await Item.findOne({ name });
    if (isItemExist) {
      return res
        .status(400)
        .json({ success: false, message: "Item Already exist" });
    }
    // save to database
    const newItem = new Item({
      name,
      price,
    });
    await newItem.save();

    const newInventory = new Inventory({
      item: newItem,
      quantity: 1,
    });
    await newInventory.save();

    return res.status(201).json({
      success: true,
      message: "New Item has been successfuly added!",
      newItem,
    });
  } catch (error) {
    console.log("Error adding Item: ", error);
    return res
      .status(400)
      .json({ success: false, message: "Error adding new Item" });
  }
};

export const patchProduct = async (req, res) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const errorMessage = result.array().map((err) => err.msg);
    return res.status(400).json({ success: false, message: errorMessage });
  }
  //fetch the id from url
  const { id } = req.params;
  const updates = matchedData(req);
  try {
    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true, //re-run schema validators
    });
    if (!updatedItem) {
      return res
        .status(404)
        .json({ success: false, message: "Item not Found" });
    }
    return res.status(200).json({
      success: true,
      message: "Item Updated Successfuly",
      item: updatedItem,
    });
  } catch (error) {
    console.log("Error Updating Item", error);
    return res
      .status(500)
      .json({ success: false, message: "Error Updating Item" });
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) {
      return res
        .status(404)
        .json({ success: false, message: "Item not Found" });
    }
    return res.status(200).json({
      success: true,
      message: "Item deleted Successfuly",
    });
  } catch (error) {
    console.log("Error deleting Item: ", error);
    return res
      .status(500)
      .json({ success: false, message: "Error deleting Item" });
  }
};
