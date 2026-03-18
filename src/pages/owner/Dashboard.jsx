import React, { useEffect, useState } from "react";
import { apiFetch } from "../../utils/api";
import { Bell, Mail, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * Dashboard - simple stats and recent properties/activities
 */

const statCards = [
  { title: "Total Properties", value: 12 },
  { title: "Active Bookings", value: 5 },
  { title: "Earnings (this month)", value: "₹46,800" },
  { title: "Pending Payments", value: "₹4,200" },
];

const recent = [
  {
    id: "P-101",
    title: "Cozy Mountain Cottage",
    action: "New booking",
    when: "2 days ago",
  },
  {
    id: "P-87",
    title: "Riverside Villa",
    action: "Price updated",
    when: "4 days ago",
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(statCards);
  const [activities, setActivities] = useState(recent);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const data = await apiFetch(
          "/bookings/owner/stats?ownerId=demo_user_001",
        );
        if (Array.isArray(data?.cards)) {
          setStats(data.cards);
        }
        if (Array.isArray(data?.recent)) {
          setActivities(data.recent);
        }
      } catch {
        // Keep static fallback data if backend is unavailable.
      }
    };

    loadDashboard();
  }, []);

  const metricCards = [
    {
      title: stats[0]?.title || "Total Properties",
      value: stats[0]?.value ?? 0,
      helper: "Total portfolio",
    },
    {
      title: stats[1]?.title || "Active Bookings",
      value: stats[1]?.value ?? 0,
      helper: "Current open stays",
    },
    {
      title: stats[2]?.title || "Earnings (this month)",
      value: stats[2]?.value ?? "₹0",
      helper: "Paid revenue",
    },
    {
      title: stats[3]?.title || "Pending Payments",
      value: stats[3]?.value ?? "₹0",
      helper: "Awaiting collection",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold text-slate-800">Dashboard</h2>

        <div className="flex items-center gap-2 ml-auto">
          <div className="flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2 w-56">
            <Search className="w-4 h-4 text-slate-500" />
            <input
              placeholder="Search"
              className="bg-transparent outline-none text-sm w-full text-slate-700 placeholder:text-slate-400"
            />
          </div>

          <button className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors">
            <Mail className="w-4 h-4" />
          </button>
          <button className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors">
            <Bell className="w-4 h-4" />
          </button>
        </div>
      </div>

      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-indigo-100 via-blue-50 to-white border border-indigo-100 p-5 sm:p-6">
        <div className="absolute -right-12 -top-10 w-44 h-44 rounded-full bg-indigo-200/40" />
        <div className="absolute right-24 -bottom-14 w-40 h-40 rounded-full bg-sky-200/30" />
        <div className="absolute right-5 top-8 w-28 h-28 rounded-full border-8 border-indigo-300/35" />

        <div className="relative">
          <h3 className="text-xl font-semibold text-slate-800">
            Sales Distribution
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Overview of platform performance
          </p>

          <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {metricCards.map((item) => (
              <article
                key={item.title}
                className="bg-white/95 rounded-2xl border border-slate-200 p-4 shadow-sm"
              >
                <p className="text-xs text-slate-500">{item.title}</p>
                <p className="text-2xl font-semibold text-slate-800 mt-1">
                  {item.value}
                </p>
                <p className="text-xs text-slate-400 mt-1">{item.helper}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <article className="bg-white rounded-2xl border border-slate-200 p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-slate-800">Sales Overview</h3>
            <span className="text-xs text-slate-400">live</span>
          </div>

          <div className="mt-5 flex items-center gap-5">
            <div
              className="w-28 h-28 rounded-full"
              style={{
                background:
                  "conic-gradient(#4f46e5 0deg 235deg, #22d3ee 235deg 300deg, #e2e8f0 300deg 360deg)",
              }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-sm font-semibold text-slate-700">
                  68%
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm text-slate-600">
              <p className="flex items-center justify-between">
                <span>Profit</span>
                <span className="font-medium text-slate-800">₹23,450</span>
              </p>
              <p className="flex items-center justify-between">
                <span>Expense</span>
                <span className="font-medium text-slate-800">₹11,260</span>
              </p>
              <p className="flex items-center justify-between">
                <span>Revenue</span>
                <span className="font-medium text-slate-800">₹34,710</span>
              </p>
            </div>
          </div>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200 p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-slate-800">Revenue Updates</h3>
            <span className="text-xs text-slate-400">monthly</span>
          </div>

          <div className="mt-5 h-28 flex items-end justify-between gap-2">
            {[30, 58, 42, 67, 50, 35, 55, 64].map((height, i) => (
              <div
                key={i}
                className={`w-6 rounded-t-md ${i === 3 ? "bg-indigo-500" : "bg-indigo-200"}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-3">
            Stable growth across booking channels
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200 p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-slate-800">Yearly Sales</h3>
            <span className="text-xs text-slate-400">2025 vs 2026</span>
          </div>

          <svg viewBox="0 0 320 120" className="w-full h-28 mt-4">
            <defs>
              <linearGradient id="lineA" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.03" />
              </linearGradient>
            </defs>
            <path
              d="M0,88 C35,42 70,94 106,67 C140,43 176,87 213,53 C245,28 280,78 320,50"
              fill="none"
              stroke="#4f46e5"
              strokeWidth="3"
            />
            <path
              d="M0,88 C35,42 70,94 106,67 C140,43 176,87 213,53 C245,28 280,78 320,50 L320,120 L0,120 Z"
              fill="url(#lineA)"
            />
            <path
              d="M0,98 C35,70 70,105 106,84 C140,62 176,94 213,71 C245,58 280,88 320,76"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
          </svg>

          <div className="mt-2 flex items-center gap-5 text-xs text-slate-500">
            <span className="flex items-center gap-2">
              <i className="w-2 h-2 rounded-full bg-indigo-500" />
              2026
            </span>
            <span className="flex items-center gap-2">
              <i className="w-2 h-2 rounded-full bg-slate-400" />
              2025
            </span>
          </div>
        </article>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-4">
        <article className="bg-white rounded-2xl border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-slate-800">Recent Activity</h3>
            <button
              onClick={() => navigate("/owner/list-property")}
              className="text-xs text-indigo-600 hover:text-indigo-700"
            >
              View all
            </button>
          </div>

          <ul className="space-y-3">
            {activities.slice(0, 6).map((a) => (
              <li
                key={a.id}
                className="flex items-start justify-between py-2 border-b border-slate-100 last:border-b-0"
              >
                <div>
                  <div className="text-base font-medium text-slate-800">
                    {a.title}
                  </div>
                  <div className="text-sm text-slate-500">{a.action}</div>
                </div>
                <div className="text-sm text-slate-400">{a.when}</div>
              </li>
            ))}
          </ul>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200 p-4">
          <h3 className="font-medium text-slate-800 mb-3">Quick Actions</h3>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate("/owner/add-property")}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              Add New Property
            </button>
            <button
              onClick={() => navigate("/owner/list-property")}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              View My Properties
            </button>
            <button
              onClick={() => navigate("/my-bookings")}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              Manage Bookings
            </button>
          </div>
        </article>
      </section>
    </div>
  );
}
