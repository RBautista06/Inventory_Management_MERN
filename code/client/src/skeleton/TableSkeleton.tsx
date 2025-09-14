import React from "react";

interface TableSkeletonProps {
  rows?: number; // number of skeleton rows
  columns?: string[]; // widths for each column (e.g. ["w-24", "w-16", "w-20"])
}

const TableSkeleton: React.FC<TableSkeletonProps> = ({
  rows = 15,
  columns = ["w-4", "w-24", "w-16", "w-20", "w-4"], // default widths
}) => {
  return (
    <table className="table w-full">
      <tbody>
        {[...Array(rows)].map((_, rowIndex) => (
          <tr key={rowIndex}>
            {columns.map((width, colIndex) => (
              <td key={colIndex}>
                <div
                  className={`h-4 ${width} bg-base-100 rounded animate-pulse`}></div>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TableSkeleton;
