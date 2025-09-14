import { X } from "lucide-react";
import { useState } from "react";
import { formatPrice, parsePrice } from "../../utils/priceFormatter";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { uploadItem } from "../../store/storeSlice/maintenanceSlice";
import { toast } from "sonner";
import { isValidItemName } from "../../utils/isItemNameValid";

const CreateItem = () => {
  const [isClicked, setIsClicked] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [price, setPrice] = useState<string>("");

  const dispatch = useDispatch<AppDispatch>();

  const handleFormatPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "");
    const normalized = raw.replace(/^0+(?=\d)/, "");
    setPrice(formatPrice(normalized));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isValidItemName(name)) {
      toast.error("Invalid Item Name");
      return;
    }

    const newItemForm = await dispatch(
      uploadItem({
        name: name,
        price: parsePrice(price),
      })
    );

    if (uploadItem.fulfilled.match(newItemForm)) {
      setPrice("");
      setName("");
      setIsClicked(false);
      toast.success("Add Item Successfully");
    } else if (uploadItem.rejected.match(newItemForm)) {
      toast.error(newItemForm.payload as string);
    }
  };

  const handleCancel = () => {
    setPrice("");
    setName("");
    setIsClicked(false);
  };

  return (
    <>
      <button
        className="btn font-semibold bg-primary/30 border border-primary px-10 hover:bg-primary"
        onClick={() => setIsClicked(!isClicked)}>
        Add Item
      </button>
      {isClicked && (
        <div className="absolute w-full h-full inset-0 bg-black/40 flex justify-center items-center">
          <div className="p-5 flex flex-col gap-4 border-2 border-primary/40  w-100 rounded-lg bg-base-300 shadow-2xl z-100">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-lg">Add Item</span>
              <div
                className="rounded-full p-1 bg-base-100  hover:scale-120 transition-all duration-100"
                onClick={() => setIsClicked(!isClicked)}>
                <X className="text-white" size={15} />
              </div>
            </div>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2">
                <label className="font-semibold">Item:</label>
                <input
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  className="border input w-full"
                  placeholder="Enter Item name..."
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-semibold">Price:</label>
                <div className="relative w-full">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 0 z-100">
                    ₱
                  </span>
                  <input
                    onChange={handleFormatPrice}
                    value={price}
                    type="text"
                    className="border input w-full pl-8"
                    placeholder="Enter price..."
                  />
                </div>
              </div>
              <div className="flex gap-5 justify-end items-center mt-5">
                <button className="btn btn-outline btn-success" type="submit">
                  Save
                </button>
                <button
                  className="btn btn-outline btn-error"
                  onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateItem;
