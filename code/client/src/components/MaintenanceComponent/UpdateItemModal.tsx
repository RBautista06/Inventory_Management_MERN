import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import type { AppDispatch } from "../../store/store";
import { formatPrice, parsePrice } from "../../utils/priceFormatter";
import {
  selectMaintenance,
  updateItem,
} from "../../store/storeSlice/maintenanceSlice";

interface UpdateItemProps {
  isOpen: boolean;
  item: {
    id: string;
    name: string;
    price: number;
  } | null;
  onClose: () => void;
}

const UpdateItemModal = ({ isOpen, item, onClose }: UpdateItemProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isUploading } = useSelector(selectMaintenance);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (item) {
      setName(item.name);
      setPrice(formatPrice(item.price.toString()));
    }
  }, [item]);

  if (!isOpen || !item) return null;

  const handleFormatPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, ""); // prevent strings or character inputted by the user
    const normalized = raw.replace(/^0+(?=\d)/, ""); // prevent input like 0001
    setPrice(formatPrice(normalized));
  };

  const handleUpdate = async () => {
    if (!item) return;

    try {
      await dispatch(
        updateItem({
          id: item.id,
          name,
          price: parsePrice(price),
        })
      ).unwrap();

      toast.success("Item updated successfully");
      onClose();
    } catch (err) {
      toast.error(err as string);
    }
  };

  return (
    <div className="absolute inset-0 flex justify-center items-center bg-black/40">
      <div className="p-5 flex flex-col gap-3 border-2 border-primary/40 w-100 rounded-lg bg-base-300 shadow-2xl">
        <h2 className="text-lg font-bold text-center">Update Item</h2>

        <div className="flex flex-col gap-2">
          <label className="font-semibold">Item:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input input-bordered w-full"
            placeholder="Enter new name"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold">Price:</label>
          <div className="relative w-full">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 z-100">
              ₱
            </span>
            <input
              onChange={handleFormatPrice}
              value={price}
              min={0}
              type="text"
              className="border input w-full pl-8"
              placeholder="Enter new price..."
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-4">
          <button
            className="btn btn-outline btn-success"
            onClick={handleUpdate}
            disabled={isUploading}>
            {isUploading ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              "Save"
            )}
          </button>
          <button className="btn btn-outline btn-error" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateItemModal;
