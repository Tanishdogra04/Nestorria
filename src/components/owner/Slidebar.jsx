import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Home, PlusSquare, List, LogOut } from "lucide-react";

/**
 * Slidebar - owner layout wrapper
 * Renders a left sidebar and an outlet (children pages).
 *
 * If your App routes currently point /owner -> <Slidebar />, this component
 * will show the sidebar and render Dashboard (or other pages) next to it.
 *
 * Uses Tailwind utility classes.
 */

const LinkItem = ({ to, icon: Icon, title }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium ${
        isActive ? "bg-yellow-50 text-yellow-600" : "text-gray-700 hover:bg-gray-50"
      }`
    }
  >
    <Icon className="w-4 h-4" />
    <span>{title}</span>
  </NavLink>
);

export default function Slidebar() {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-r from-[#fffbee] to-white
min-h-screen bg-gray-50 pt-24">
      <div className="max-w-[1200px] mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col md:flex-row">
          {/* Sidebar */}
          <aside className="w-full md:w-64 border-r hidden md:block">
            <div className="p-4 border-b">
              <h3 className="text-lg font-semibold">Owner Panel</h3>
              <p className="text-xs text-gray-500 mt-1">Manage properties & bookings</p>
            </div>

            <nav className="p-3 space-y-1">
              <LinkItem to="/owner" icon={Home} title="Dashboard" />
              <LinkItem to="/owner/add-property" icon={PlusSquare} title="Add Property" />
              <LinkItem to="/owner/list-property" icon={List} title="My Properties" />
              <button
                onClick={() => {
                  // small example: logout then redirect - replace with real logout
                  navigate("/");
                }}
                className="mt-4 flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </button>
            </nav>
          </aside>

          {/* Content area */}
          <main className="flex-1 p-4 md:p-6">
            {/* For backwards compatibility with your current routing (Slidebar route renders this component),
                we render the Outlet; if you didn't nest routes, the App's Dashboard route will still work.
                You can also render a default child here if needed. */}
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
