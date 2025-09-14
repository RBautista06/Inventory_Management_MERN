import { configureStore } from "@reduxjs/toolkit";
import maintenaceReducer from "./storeSlice/maintenanceSlice";
import inventoryReducer from "./storeSlice/inventorySlice";
import salesReducer from "./storeSlice/salesSlice";
export const store = configureStore({
  reducer: {
    maintenance: maintenaceReducer,
    inventory: inventoryReducer,
    sales: salesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
