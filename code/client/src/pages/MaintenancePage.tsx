import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import CreateItem from "../components/MaintenanceComponent/CreateItemModal";
import type { AppDispatch } from "../store/store";
import {
  getItems,
  removeItem,
  selectMaintenance,
} from "../store/storeSlice/maintenanceSlice";
import TableSkeleton from "../skeleton/TableSkeleton";
import { toast } from "sonner";
import { formatDate } from "../utils/formatDate";
import UpdateItemModal from "../components/MaintenanceComponent/UpdateItemModal";

const MaintenancePage = () => {
  /// need id and string here to pass for the delete modal
  const [confirmDelete, setConfirmDelete] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const dispatch = useDispatch<AppDispatch>();
  const { items, isItemLoading, error } = useSelector(selectMaintenance);
  const { newItem } = useSelector(selectMaintenance);

  const [updateItem, setUpdateItem] = useState<{
    id: string;
    name: string;
    price: number;
  } | null>(null);

  useEffect(() => {
    dispatch(getItems());
  }, [dispatch, newItem]); // rereder when newItem is added

  const handleDelete = async () => {
    if (confirmDelete) {
      try {
        await dispatch(removeItem(confirmDelete.id)).unwrap();
        toast.success("Deleted Item Successfully");
        setConfirmDelete(null);
      } catch (err) {
        toast.error(err as string); // from rejectWithValue
      }
    }
  };

  return (
    <div className="h-full w-full rounded-lg p-4 bg-base-300">
      <div className="flex justify-between">
        <span className="text-lg font-bold text-white">Items</span>
        <CreateItem />
      </div>

      <div className="overflow-x-auto">
        {isItemLoading && <TableSkeleton />}
        {error && <p className="p-4 text-center text-red-500">{error}</p>}
        {!isItemLoading && !error && (
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Item</th>
                <th>Price</th>
                <th>Date Added</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items && items.length > 0 ? (
                items.map((item, index) => (
                  <tr
                    key={index}
                    onClick={() =>
                      setUpdateItem({
                        id: item._id,
                        name: item.name,
                        price: item.price,
                      })
                    }
                    className="cursor-pointer hover:bg-base-200">
                    <th>{index + 1}</th>
                    <td>{item.name}</td>
                    <td>₱ {item.price.toLocaleString("en-US")}</td>
                    <td>{formatDate(item.createdAt)}</td>
                    <td>
                      <button
                        className="flex items-center text-red-400 hover:scale-120 transition-all duration-300"
                        onClick={(e) => {
                          e.stopPropagation(); // to stop triggering in row click
                          setConfirmDelete({ id: item._id, name: item.name });
                        }}>
                        <X size={15} />
                      </button>
                    </td>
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
      {/* confirm delete modal */}
      {confirmDelete && (
        <div className="absolute inset-0 flex justify-center items-center ">
          <div className="p-5 flex flex-col gap-2 border-2 border-primary/40 w-96 rounded-lg bg-base-300 shadow-2xl">
            <p className="text-sm font-semibold text-center">
              Are you sure you want to delete "{confirmDelete.name}"?
            </p>
            <p className="text-xs text-center text-gray-400">
              This action cannot be undone.
            </p>
            <div className="flex justify-center gap-4 mt-4">
              <button className="btn btn-error" onClick={handleDelete}>
                Delete
              </button>
              <button
                className="btn btn-outline"
                onClick={() => setConfirmDelete(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      <UpdateItemModal
        isOpen={!!updateItem} // !! so i can convert it to boolean
        item={updateItem}
        onClose={() => setUpdateItem(null)}
      />
    </div>
  );
};

export default MaintenancePage;
