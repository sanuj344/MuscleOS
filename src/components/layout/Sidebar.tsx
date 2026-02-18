import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Members", to: "/members" },
  { label: "Trainers", to: "/trainers" },
  { label: "Plans", to: "/plans" },
  { label: "Attendance", to: "/attendance" },
  { label: "Payments", to: "/payments" },
  { label: "Classes / Schedule", to: "/classes" },
  { label: "Reports", to: "/reports" },
  { label: "Settings", to: "/settings" },
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="logo-dot" />
        <div>
          <h1>MuscleOS</h1>
          <span>Gym Management</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `sidebar-link${isActive ? " active" : ""}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
