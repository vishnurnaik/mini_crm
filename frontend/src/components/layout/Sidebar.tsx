import {
  LayoutDashboard,
  Users,
  Package,
  FileText,
  Boxes,
  LogOut
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const menu = [
  {
    label: "Dashboard",
    path: "/",
    icon: LayoutDashboard
  },
  {
    label: "Customers",
    path: "/customers",
    icon: Users
  },
  {
    label: "Products",
    path: "/products",
    icon: Package
  },
  {
    label: "Stock",
    path: "/stock",
    icon: Boxes
  },
  {
    label: "Challans",
    path: "/challans",
    icon: FileText
  }
];

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          E
        </div>

        <div>
          <strong>ERPFlow</strong>
          <span>Operations Portal</span>
        </div>
      </div>

      <nav>
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "nav-link active"
                  : "nav-link"
              }
            >
              <Icon size={19} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <button
        className="logout"
        onClick={logout}
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}