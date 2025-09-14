import { useState } from "react";
import type { AppDispatch } from "../../store/store";
import { useDispatch, useSelector } from "react-redux";
import {
  selectInventory,
  addInventory,
} from "../../store/storeSlice/inventorySlice";
import { toast } from "sonner";

const AddInventory = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { inventory, isAddingQuantity } = useSelector(selectInventory);

  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [quantity, setQuantity] = useState<number | "">("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || !quantity || Number(quantity) <= 0) return;

    const resultAction = await dispatch(
      addInventory({ id: selectedId, quantity: Number(quantity) })
    );

    if (addInventory.fulfilled.match(resultAction)) {
      toast.success("Successfully updated item quantity");
      setIsOpen(false);
      setSelectedId("");
      setQuantity("");
    } else if (addInventory.rejected.match(resultAction)) {
      toast.error(resultAction.payload as string);
    }
  };

  return (
    <>
      <button
        className="btn font-semibold bg-primary/30 border border-primary px-10 hover:bg-primary"
        onClick={() => setIsOpen(true)}>
        Add Inventory
      </button>

      {isOpen && (
        <div className="absolute inset-0 w-full h-full bg-black/40 flex justify-center items-center z-100">
          <form
            onSubmit={handleSubmit}
            className="p-5 flex flex-col gap-4 border-2 border-primary/40 w-96 rounded-lg bg-base-300 shadow-2xl">
            {/* Item Select */}
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Item:</label>
              <select
                className="select w-full"
                value={selectedId}
                onChange={(e) => {
                  setSelectedId(e.target.value);
                  if (quantity === "") {
                    setQuantity(1);
                  }
                }}
                required>
                <option value="">Select an item</option>
                {inventory?.map((inv) => (
                  <option key={inv._id} value={inv._id}>
                    {inv.item?.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity Input */}
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Quantity:</label>
              <input
                type="number"
                className="border input w-full"
                placeholder="Enter quantity..."
                min={1}
                required
                value={quantity}
                onChange={(e) =>
                  setQuantity(
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
              />
            </div>

            <div className="flex gap-5 justify-end items-center mt-5">
              <button
                className="btn btn-outline btn-success"
                type="submit"
                disabled={isAddingQuantity}>
                {isAddingQuantity ? "Saving..." : "Save"}
              </button>
              <button
                className="btn btn-outline btn-error"
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setSelectedId("");
                  setQuantity("");
                }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default AddInventory;
