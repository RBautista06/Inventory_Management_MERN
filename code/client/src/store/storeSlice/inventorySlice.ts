import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Item } from "./maintenanceSlice";
import { axiosInstance } from "../../axios/axios";
import { getErrorMessage } from "../../utils/getErrorMessage";
import type { RootState } from "../store";

export interface Inventory {
  _id: string;
  item: Item | null;
  quantity: number;
  dateAdded: Date;
}

interface InventortState {
  inventory: Inventory[] | null;
  isInventoryLoading: boolean;
  isAddingQuantity: boolean;
  error: string | null;
  newInventory: Inventory | null;
}

const initialState: InventortState = {
  inventory: null,
  isInventoryLoading: false,
  isAddingQuantity: false,
  error: null,
  newInventory: null,
};

export const getInventory = createAsyncThunk(
  "inventory/getItems",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/inventory/item");
      return res.data.inventory;
    } catch (err: any) {
      return rejectWithValue(getErrorMessage(err, "Error Fetching items"));
    }
  }
);

export const addInventory = createAsyncThunk(
  "inventory/addInventory",
  async (inventory: { id: string; quantity: number }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.patch(`/inventory/item/${inventory.id}`, {
        quantity: inventory.quantity,
      });
      return res.data.inventory;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, "Error Updating Quantity"));
    }
  }
);

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getInventory.pending, (state) => {
        state.isInventoryLoading = true;
        state.error = null;
      })
      .addCase(getInventory.fulfilled, (state, action) => {
        state.isInventoryLoading = false;
        state.inventory = action.payload;
        state.error = null;
      })
      .addCase(getInventory.rejected, (state, action) => {
        state.isInventoryLoading = false;
        state.error = action.payload as string;
      })
      .addCase(addInventory.pending, (state) => {
        state.isAddingQuantity = true;
        state.error = null;
      })
      .addCase(addInventory.fulfilled, (state, action) => {
        state.isAddingQuantity = false;
        if (state.inventory) {
          state.inventory = state.inventory.map((inv) =>
            inv._id === action.payload._id ? action.payload : inv
          ); //update the id payload that is changed else keep unchaged
        } else {
          state.inventory = [action.payload];
        }
        state.newInventory = action.payload; // store latest added/updated item
      })
      .addCase(addInventory.rejected, (state, action) => {
        state.isAddingQuantity = false;
        state.error = action.payload as string;
      });
  },
});

export const selectInventory = (state: RootState) => state.inventory;
export default inventorySlice.reducer;
