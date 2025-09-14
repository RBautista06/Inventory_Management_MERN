import { useDispatch, useSelector } from "react-redux";
import { getSales, selectSales } from "../store/storeSlice/salesSlice";
import type { AppDispatch } from "../store/store";
import { formatDate } from "../utils/formatDate";
import { useEffect } from "react";
import TableSkeleton from "../skeleton/TableSkeleton";
import AddSalesModal from "../components/SalesComponent/AddSalesModal";
import { formatPrice } from "../utils/priceFormatter";
import { Link } from "react-router-dom";

const SalesPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { sales, isFetchSalesLoading, error, newSales } =
    useSelector(selectSales);

  useEffect(() => {
    dispatch(getSales());
  }, [dispatch, newSales]);

  return (
    <div className="h-full w-full rounded-lg p-4 bg-base-300">
      <div className="flex justify-between">
        <span className="text-lg font-bold text-white">Sales</span>
        <div className="flex gap-4">
          <Link
            to="/sales-report"
            className="btn font-semibold bg-primary/30 border border-primary px-10 hover:bg-primary">
            Generate Report
          </Link>
          <AddSalesModal />
        </div>
      </div>
      <div className="overflow-x-auto">
        {isFetchSalesLoading && (
          <TableSkeleton columns={["w-4", "w-24", "w-16", "w-20"]} />
        )}
        {!isFetchSalesLoading && !error && (
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Item</th>
                <th>Quantity</th>
                <th>Total Sales</th>
                <th>Date Tendered</th>
              </tr>
            </thead>
            <tbody>
              {sales && sales.length > 0 ? (
                sales.map((sales, index) => (
                  <tr key={index}>
                    <th>{index + 1}</th>
                    <td>{sales?.inventory?.item?.name}</td>
                    <td>{sales.quantity}</td>
                    <td>₱ {formatPrice(sales.totalSales.toString())}</td>
                    <td>{formatDate(sales.dateTendered)}</td>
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

export default SalesPage;
