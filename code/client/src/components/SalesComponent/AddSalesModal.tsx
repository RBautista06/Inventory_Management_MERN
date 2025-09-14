import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../../store/store";
import {
  getInventory,
  selectInventory,
} from "../../store/storeSlice/inventorySlice";
import { addSales } from "../../store/storeSlice/salesSlice";
import { toast } from "sonner";

const AddSalesModal = () => {
  const [isClicked, setIsClicked] = useState(false);
  const [selectedId, setSelectedId] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);

  const dispatch = useDispatch<AppDispatch>();
  const { inventory } = useSelector(selectInventory);

  useEffect(() => {
    dispatch(getInventory());
  }, [dispatch]);

  // Get selected item object
  const selectedItem = inventory?.find((inv) => inv._id === selectedId);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    if (!selectedItem) {
      setQuantity(value);
      return;
    }
    if (value > selectedItem.quantity) {
      setQuantity(selectedItem.quantity); // cap at stock
    } else if (value < 1) {
      setQuantity(1); // minimum
    } else {
      setQuantity(value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || quantity < 1) return;

    const resultAction = await dispatch(
      addSales({ id: selectedId, saleQuantity: Number(quantity) })
    );
    dispatch(getInventory());
    if (addSales.fulfilled.match(resultAction)) {
      toast.success("Sale recorded successfully");
      setIsClicked(false);
      setSelectedId("");
      setQuantity(1);
    } else {
      toast.error(resultAction.payload as string);
    }
  };

  return (
    <>
      <button
        className="btn font-semibold bg-primary/30 border border-primary px-10 hover:bg-primary"
        onClick={() => setIsClicked(true)}>
        Add Sales
      </button>

      {isClicked && (
        <div className="absolute inset-0 w-full h-full bg-black/40 flex justify-center items-center z-100">
          <form
            onSubmit={handleSubmit}
            className="p-5 flex flex-col gap-4 border-2 border-primary/40 w-96 rounded-lg bg-base-300 shadow-2xl">
            {/* Item Select */}
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Item:</label>
              <select
                className="select w-full"
                required
                value={selectedId}
                onChange={(e) => {
                  setSelectedId(e.target.value);
                  setQuantity(1); // reset quantity when item changes
                }}>
                <option value="">Select an item</option>
                {inventory?.map((inv) => (
                  <option key={inv._id} value={inv._id}>
                    {inv.item?.name}
                  </option>
                ))}
              </select>

              {selectedItem && (
                <div className="flex gap-2 items-center">
                  <span>Stock:</span>
                  <span
                    className={`${
                      selectedItem.quantity < 10
                        ? "text-red-600"
                        : "text-green-600"
                    } text-sm`}>
                    <strong>{selectedItem.quantity}</strong>
                  </span>
                </div>
              )}
            </div>

            {/* Quantity Input */}
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Quantity:</label>
              <input
                type="number"
                className="border input w-full"
                placeholder="Enter quantity..."
                min={1}
                max={selectedItem?.quantity}
                value={quantity}
                onChange={handleQuantityChange}
                required
              />
            </div>

            <div className="flex gap-5 justify-end items-center mt-5">
              <button className="btn btn-outline btn-success" type="submit">
                Save
              </button>
              <button
                className="btn btn-outline btn-error"
                type="button"
                onClick={() => setIsClicked(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default AddSalesModal;
