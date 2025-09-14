import { defaults } from "chart.js/auto";
import { Line } from "react-chartjs-2";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import type { AppDispatch } from "../store/store";
import { getSales, selectSales } from "../store/storeSlice/salesSlice";
import FilterSales from "../components/SalesComponent/FilterSales";

defaults.maintainAspectRatio = false;
defaults.responsive = true;

const SalesChart = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { sales } = useSelector(selectSales);

  const [filteredSales, setFilteredSales] = useState<typeof sales>(sales);

  useEffect(() => {
    dispatch(getSales());
  }, [dispatch]);

  useEffect(() => {
    setFilteredSales(sales); // update filteredSales when sales updates
  }, [sales]);

  const handleFilter = (
    selectedItems: string[],
    startDate: string,
    endDate: string
  ) => {
    if (!sales) return;

    const filtered = sales.filter((s) => {
      const itemId = s.inventory?.item?._id;
      const saleDate = new Date(s.dateTendered).toISOString().split("T")[0];

      const matchItem = selectedItems.length
        ? selectedItems.includes(itemId!)
        : true;
      const matchStart = startDate ? saleDate >= startDate : true;
      const matchEnd = endDate ? saleDate <= endDate : true;

      return matchItem && matchStart && matchEnd;
    });

    setFilteredSales(filtered);
  };

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const items = Array.from(
    new Set(filteredSales?.map((s) => s.inventory?.item?.name))
  );

  const datasets = items?.map((itemName, idx) => {
    const monthlySales =
      months.map((_, monthIndex) => {
        return filteredSales
          ?.filter(
            (s) =>
              s.inventory?.item?.name === itemName &&
              new Date(s.dateTendered).getMonth() === monthIndex
          )
          .reduce((acc, s) => acc + s.totalSales, 0);
      }) || [];

    const color = `hsl(${(idx * 60) % 360}, 70%, 50%)`;

    return {
      label: itemName,
      data: monthlySales,
      borderColor: color,
      backgroundColor: color,
      fill: false,
      tension: 0.3,
    };
  });

  return (
    <div className="h-full w-full rounded-lg p-4 bg-base-300">
      <div className="flex justify-between">
        <span className="text-lg font-bold text-white">Sales Report</span>
        <FilterSales onFilter={handleFilter} />
      </div>

      <div className="w-full h-96 bg-base-200 p-4 rounded-lg mt-5">
        <Line
          data={{
            labels: months,
            datasets: datasets || [],
          }}
          options={{
            plugins: {
              legend: { position: "bottom" },
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  callback: (value) => `₱${Number(value).toLocaleString()}`,
                },
              },
            },
          }}
        />
      </div>
    </div>
  );
};

export default SalesChart;
