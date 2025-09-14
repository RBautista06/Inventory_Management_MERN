import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../axios/axios";
import { getErrorMessage } from "../../utils/getErrorMessage";
import type { RootState } from "../store";
import type { Inventory } from "./inventorySlice";

interface Sales {
  _id: string;
  inventory: Inventory | null;
  quantity: number;
  totalSales: number;
  dateTendered: Date;
}

interface SalesState {
  sales: Sales[] | null;
  isFetchSalesLoading: boolean;
  isAddSalesLoading: boolean;
  error: string | null;
  newSales: Sales[] | null;
}

const initialState: SalesState = {
  sales: null,
  isFetchSalesLoading: false,
  isAddSalesLoading: false,
  error: null,
  newSales: null,
};

export const getSales = createAsyncThunk(
  "sales/getSales",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/sales/getSales");
      return res.data.sales;
    } catch (err: any) {
      return rejectWithValue(getErrorMessage(err, "Error Fetching items"));
    }
  }
);

export const addSales = createAsyncThunk(
  "sales/fetchSales",
  async (sales: { id: string; saleQuantity: number }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(`/sales/addSale/${sales.id}`, {
        saleQuantity: sales.saleQuantity,
      });
      return res.data.sales;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, "Error Adding Sales"));
    }
  }
);

const salesSlice = createSlice({
  name: "sales",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch sales
      .addCase(getSales.fulfilled, (state, action) => {
        state.isFetchSalesLoading = false;
        state.sales = action.payload;
      })
      .addCase(getSales.pending, (state) => {
        state.isFetchSalesLoading = true;
        state.error = null;
      })
      .addCase(getSales.rejected, (state, action) => {
        state.isFetchSalesLoading = false;
        state.error = action.payload as string;
      })

      // add sales
      .addCase(addSales.pending, (state) => {
        state.isAddSalesLoading = true;
        state.error = null;
      })
      .addCase(addSales.fulfilled, (state, action) => {
        state.isAddSalesLoading = false;
        state.newSales = [action.payload]; // you could push or update
      })
      .addCase(addSales.rejected, (state, action) => {
        state.isAddSalesLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const selectSales = (state: RootState) => state.sales;
export default salesSlice.reducer;
