import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation(); // for conditional classname
  const links = [
    {
      label: "Maintenance",
      path: "/",
    },
    {
      label: "Inventory",
      path: "/inventory",
    },
    {
      label: "Sales",
      path: "/sales",
      activePaths: ["/sales", "/sales-report"], //add some child path for ui
    },
  ];

  return (
    <div className="flex gap-4 items-center bg-base-300 p-4 rounded-lg">
      {links.map((link, i) => {
        const isActive = link.activePaths
          ? link.activePaths.includes(location.pathname)
          : location.pathname === link.path;

        return (
          <Link
            key={i}
            to={link.path}
            className={`py-2 px-4 rounded-lg font-semibold hover:bg-primary/50 hover:scale-105 transition-all duration-300 ${
              isActive ? "bg-primary/80 text-white" : "bg-base-100"
            }`}>
            {link.label}
          </Link>
        );
      })}
    </div>
  );
};

export default Navbar;
