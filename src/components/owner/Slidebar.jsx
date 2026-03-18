import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Home,
  PlusSquare,
  List,
  LogOut,
  Settings,
  LayoutGrid,
} from "lucide-react";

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
      `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-sm font-medium ${
        isActive
          ? "bg-indigo-50 text-indigo-700"
          : "text-slate-600 hover:bg-slate-100"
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
    <div className="bg-linear-to-r from-[#f8faff] to-[#f2f6ff] min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col md:flex-row">
          {/* Sidebar */}
          <aside className="w-full md:w-72 border-r border-slate-200 hidden md:flex md:flex-col">
            <div className="p-5 border-b border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                  <LayoutGrid className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">
                  Owner Panel
                </h3>
              </div>
              <p className="text-xs text-slate-500">
                Manage properties, bookings and activity analytics
              </p>
            </div>

            <nav className="p-4 space-y-1.5">
              <LinkItem to="/owner" icon={Home} title="Dashboard" />
              <LinkItem
                to="/owner/add-property"
                icon={PlusSquare}
                title="Add Property"
              />
              <LinkItem
                to="/owner/list-property"
                icon={List}
                title="My Properties"
              />

              <button
                onClick={() => navigate("/owner")}
                className="mt-3 w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                <Settings className="w-4 h-4" />
                Settings
              </button>

              <button
                onClick={() => {
                  // small example: logout then redirect - replace with real logout
                  navigate("/");
                }}
                className="mt-6 flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </button>
            </nav>

            <div className="mt-auto p-4 border-t border-slate-200">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Plan</p>
                <p className="text-sm font-semibold text-slate-800 mt-1">
                  Professional
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Advanced dashboard analytics enabled
                </p>
              </div>
            </div>
          </aside>

          {/* Content area */}
          <main className="flex-1 p-4 md:p-6 bg-slate-50/40">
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
