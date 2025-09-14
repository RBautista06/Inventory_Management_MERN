import { useDispatch, useSelector } from "react-redux";
import AddInventory from "../components/InventoryComponent/AddInventoryModal";
import type { AppDispatch } from "../store/store";
import {
  getInventory,
  selectInventory,
} from "../store/storeSlice/inventorySlice";
import { formatDate } from "../utils/formatDate";
import { useEffect } from "react";
import TableSkeleton from "../skeleton/TableSkeleton";

const InventoryPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { inventory, isInventoryLoading, error, newInventory } =
    useSelector(selectInventory);

  useEffect(() => {
    dispatch(getInventory());
  }, [dispatch, newInventory]);

  return (
    <div className="h-full w-full rounded-lg p-4 bg-base-300">
      <div className="flex justify-between">
        <span className="text-lg font-bold text-white">Inventory</span>

        <AddInventory />
      </div>

      <div className="overflow-x-auto">
        {isInventoryLoading && (
          <TableSkeleton columns={["w-4", "w-24", "w-16", "w-20"]} />
        )}
        {!isInventoryLoading && !error && (
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Item</th>
                <th>Quantity</th>
                <th>Date Added</th>
              </tr>
            </thead>
            <tbody>
              {inventory && inventory.length > 0 ? (
                inventory.map((inventory, index) => (
                  <tr key={index}>
                    <th>{index + 1}</th>
                    <td>{inventory.item?.name}</td>
                    <td>{inventory.quantity.toLocaleString("en-US")}</td>
                    <td>{formatDate(inventory.dateAdded)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center p-4 text-gray-400">
                    No items found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default InventoryPage;
