import { createBrowserRouter, Outlet } from "react-router-dom";
import MaintenancePage from "../pages/MaintenancePage";
import Navbar from "../components/Navbar";
import InventoryPage from "../pages/InventoryPage";
import SalesPage from "../pages/SalesPage";
import SalesChart from "../pages/SalesChart";

const AppWrapper = () => {
  return (
    <div className="w-full h-screen flex justify-center">
      <div className="w-4xl p-4 flex flex-col gap-2">
        <Navbar /> {/* navbar to global */}
        <div className="flex-1 flex items-center justify-center">
          <Outlet /> {/* for child routes */}
        </div>
      </div>
    </div>
  );
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppWrapper />,
    children: [
      {
        path: "/",
        element: <MaintenancePage />,
      },
      {
        path: "/inventory",
        element: <InventoryPage />,
      },
      {
        path: "/sales",
        element: <SalesPage />,
      },
      {
        path: "/sales-report",
        element: <SalesChart />,
      },
    ],
  },
]);
