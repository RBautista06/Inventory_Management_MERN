import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../axios/axios";
import type { RootState } from "../store";
import { getErrorMessage } from "../../utils/getErrorMessage";

export interface Item {
  _id: string;
  name: string;
  price: number;
  createdAt: Date;
}

interface MaintenanceState {
  items: Item[] | null;
  newItem: Item | null;
  isItemLoading: boolean;
  isUploading: boolean;
  error: string | null;
}

const initialState: MaintenanceState = {
  items: null,
  newItem: null,
  isItemLoading: false,
  isUploading: false,
  error: null,
};

export const getItems = createAsyncThunk(
  "maintenance/getItems",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/maintenance/item");
      return res.data.items;
    } catch (err: any) {
      return rejectWithValue(getErrorMessage(err, "Error Fetching items"));
    }
  }
);

export const uploadItem = createAsyncThunk(
  "maintenance/uploadItem",
  async (
    item: {
      name: string;
      price: number;
    },
    { rejectWithValue }
  ) => {
    try {
      const res = await axiosInstance.post("/maintenance/item", item);
      return res.data.newItem;
    } catch (err: any) {
      return rejectWithValue(getErrorMessage(err, "Error Uploading Item"));
    }
  }
);
export const updateItem = createAsyncThunk(
  "maintenance/updateItem",
  async (
    item: { id: string; name: string; price: number },
    { rejectWithValue }
  ) => {
    try {
      const res = await axiosInstance.patch(`/maintenance/item/${item.id}`, {
        name: item.name,
        price: item.price,
      });
      return res.data.item;
    } catch (err: any) {
      return rejectWithValue(getErrorMessage(err, "Error Updating Item"));
    }
  }
);
export const removeItem = createAsyncThunk(
  "maintenance/deleteItem",
  async (itemId: string, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/maintenance/item/${itemId}`);
      return itemId;
    } catch (err: any) {
      return rejectWithValue(getErrorMessage(err, "Error Removing Item"));
    }
  }
);

const maintenanceSlice = createSlice({
  name: "maintenance",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetching items
      .addCase(getItems.pending, (state) => {
        state.isItemLoading = true;
        state.error = null;
      })
      .addCase(getItems.fulfilled, (state, action) => {
        state.isItemLoading = false;
        state.items = action.payload;
      })
      .addCase(getItems.rejected, (state, action) => {
        state.isItemLoading = false;
        state.error = action.payload as string;
      })

      // uploading items
      .addCase(uploadItem.pending, (state) => {
        state.isUploading = true;
        state.error = null;
      })
      .addCase(uploadItem.fulfilled, (state, action) => {
        state.isUploading = false;
        state.newItem = action.payload;
      })
      .addCase(uploadItem.rejected, (state, action) => {
        state.isUploading = false;
        state.error = action.payload as string;
      })

      ///removing items
      .addCase(removeItem.pending, (state) => {
        state.isUploading = true;
        state.error = null;
      })
      .addCase(removeItem.fulfilled, (state, action) => {
        state.isUploading = false;
        state.items = state.items
          ? state.items.filter((item) => item._id !== action.payload)
          : null;
      })
      .addCase(removeItem.rejected, (state, action) => {
        state.isUploading = false;
        state.error = action.payload as string;
      })

      .addCase(updateItem.fulfilled, (state, action) => {
        state.isUploading = false;
        state.items = state.items
          ? state.items.map((item) =>
              item._id === action.payload._id ? action.payload : item
            )
          : [action.payload];
      })
      .addCase(updateItem.pending, (state) => {
        state.isUploading = true;
        state.error = null;
      })
      .addCase(updateItem.rejected, (state, action) => {
        state.isUploading = false;
        state.error = action.payload as string;
      });
  },
});

export const selectMaintenance = (state: RootState) => state.maintenance;
export default maintenanceSlice.reducer;
