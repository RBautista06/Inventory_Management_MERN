import { X, ChevronDown } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../../store/store";
import {
  getItems,
  selectMaintenance,
} from "../../store/storeSlice/maintenanceSlice";

interface FilterSalesProps {
  onFilter: (
    selectedItems: string[],
    startDate: string,
    endDate: string
  ) => void;
}

const FilterSales: React.FC<FilterSalesProps> = ({ onFilter }) => {
  const [isFilterClicked, setIsFilterClicked] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  const dispatch = useDispatch<AppDispatch>();
  const { items, newItem } = useSelector(selectMaintenance);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dispatch(getItems());
  }, [dispatch, newItem]);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCheckboxChange = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilter(selectedItems, startDate, endDate);
    setIsFilterClicked(false);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <>
      <button
        className="btn font-semibold bg-primary/30 border border-primary px-10 hover:bg-primary"
        onClick={() => setIsFilterClicked(!isFilterClicked)}>
        Filter
      </button>

      {isFilterClicked && (
        <div className="absolute inset-0 w-full h-full bg-black/40 flex justify-center items-center z-100">
          <div className="p-5 flex flex-col gap-4 border-2 border-primary/40 w-96 rounded-lg bg-base-300 shadow-2xl">
            <div className="flex justify-between items-center ">
              <span className="font-semibold text-lg">Filter Graph</span>
              <div
                className="rounded-full p-1 bg-base-100 hover:scale-120 transition-all duration-100"
                onClick={() => setIsFilterClicked(false)}>
                <X className="text-white" size={15} />
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Multi-select dropdown */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold">Items:</label>
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    className="w-full border rounded p-2 flex justify-between items-center bg-base-100"
                    onClick={() => setDropdownOpen(!dropdownOpen)}>
                    {selectedItems.length
                      ? `${selectedItems.length} item(s) selected`
                      : "Select items"}
                    <ChevronDown size={18} />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute z-50 w-full bg-base-100 border rounded mt-1 max-h-60 overflow-y-auto shadow-lg">
                      {items?.map((inv) => (
                        <label
                          key={inv._id}
                          className="flex items-center gap-2 p-2 hover:bg-base-200 cursor-pointer">
                          <input
                            type="checkbox"
                            value={inv._id}
                            checked={selectedItems.includes(inv._id)}
                            onChange={() => handleCheckboxChange(inv._id)}
                            className="checkbox"
                          />
                          {inv.name}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Start & End Date */}
              <div className="flex gap-4 mt-2">
                <div className="flex flex-col gap-1 w-1/2">
                  <label className="font-semibold">Start Date:</label>
                  <input
                    type="date"
                    value={startDate}
                    max={today}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="input input-bordered w-full"
                  />
                </div>
                <div className="flex flex-col gap-1 w-1/2">
                  <label className="font-semibold">End Date:</label>
                  <input
                    type="date"
                    value={endDate}
                    max={today}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="input input-bordered w-full"
                  />
                </div>
              </div>

              <div className="flex gap-5 justify-end items-center mt-5">
                <button className="btn btn-outline btn-success" type="submit">
                  Apply Filter
                </button>
                <button
                  className="btn btn-outline btn-error"
                  type="button"
                  onClick={() => setIsFilterClicked(false)}>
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

export default FilterSales;
