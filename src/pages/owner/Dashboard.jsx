import React, { useEffect, useState } from "react";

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
  { id: "P-101", title: "Cozy Mountain Cottage", action: "New booking", when: "2 days ago" },
  { id: "P-87", title: "Riverside Villa", action: "Price updated", when: "4 days ago" },
];

export default function Dashboard() {
  const [stats, setStats] = useState(statCards);
  const [activities, setActivities] = useState(recent);

  useEffect(() => {
    // load real data from API later; simulated here
    // fetch('/api/owner/stats').then...
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.title} className="p-4 bg-white border rounded-lg">
            <div className="text-xs text-gray-500">{s.title}</div>
            <div className="text-2xl font-semibold mt-2">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="bg-white border rounded-lg p-4">
          <h3 className="font-medium mb-2">Recent Activity</h3>
          <ul className="space-y-3">
            {activities.map((a) => (
              <li key={a.id} className="flex items-start justify-between">
                <div>
                  <div className="text-sm font-medium">{a.title}</div>
                  <div className="text-xs text-gray-500">{a.action}</div>
                </div>
                <div className="text-xs text-gray-400">{a.when}</div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white border rounded-lg p-4">
          <h3 className="font-medium mb-2">Quick Actions</h3>
          <div className="flex flex-col gap-3">
            <button className="px-4 py-2 rounded-md bg-blue-600 text-white">Add New Property</button>
            <button className="px-4 py-2 rounded-md border">View My Properties</button>
            <button className="px-4 py-2 rounded-md border">Manage Bookings</button>
          </div>
        </section>
      </div>
    </div>
  );
}
