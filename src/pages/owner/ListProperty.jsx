import React, { useEffect, useState } from "react";
import { apiFetch } from "../../utils/api";

/**
 * ListProperty - show properties in a table/grid with edit/delete
 * Replace local data with API fetch in future.
 */

export default function ListProperty() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const perPage = 6;

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const data = await apiFetch("/properties");
        const mapped = (data || []).map((item) => ({
          id: item._id,
          title: item.title,
          location: item.city || item.address || "-",
          price: item.price?.rent || item.price?.sale || 0,
          status: item.status || "available",
        }));
        setItems(mapped);
      } catch {
        setItems([]);
      }
    };

    fetchProperties();
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this property?"))
      return;
    apiFetch(`/properties/${id}`, { method: "DELETE" })
      .then(() => {
        setItems((p) => p.filter((it) => it.id !== id));
      })
      .catch(() => {
        alert("Failed to delete property.");
      });
  };

  const toggleStatus = (id) => {
    const current = items.find((it) => it.id === id);
    if (!current) return;

    const currentStatus = current.status;
    const nextStatus = currentStatus === "inactive" ? "active" : "inactive";

    apiFetch(`/properties/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: nextStatus }),
    })
      .then((updated) => {
        setItems((p) =>
          p.map((it) =>
            it.id === id ? { ...it, status: updated.status } : it,
          ),
        );
      })
      .catch(() => {
        alert("Failed to update property status.");
      });
  };

  const paged = items.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">My Properties</h2>
        <div className="text-sm text-gray-600">{items.length} properties</div>
      </div>

      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-3 text-sm">ID</th>
              <th className="text-left px-4 py-3 text-sm">Title</th>
              <th className="text-left px-4 py-3 text-sm">Location</th>
              <th className="text-left px-4 py-3 text-sm">Price</th>
              <th className="text-left px-4 py-3 text-sm">Status</th>
              <th className="text-right px-4 py-3 text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  No properties found.
                </td>
              </tr>
            )}
            {paged.map((item) => (
              <tr key={item.id} className="border-t last:border-b">
                <td className="px-4 py-3 text-sm font-mono">{item.id}</td>
                <td className="px-4 py-3 text-sm">{item.title}</td>
                <td className="px-4 py-3 text-sm">{item.location}</td>
                <td className="px-4 py-3 text-sm">₹{item.price}</td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${item.status === "active" ? "bg-green-50 text-green-800" : "bg-gray-100 text-gray-700"}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => toggleStatus(item.id)}
                      className="px-2 py-1 text-xs rounded border"
                    >
                      Toggle
                    </button>
                    <button
                      onClick={() => alert("Edit flow (implement)")}
                      className="px-2 py-1 text-xs rounded border"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="px-2 py-1 text-xs rounded bg-red-600 text-white"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* pagination */}
        <div className="flex items-center justify-between px-4 py-3 bg-white border-t">
          <div className="text-sm text-gray-600">
            Showing {paged.length} of {items.length}
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1 rounded border text-sm"
            >
              Prev
            </button>
            <div className="px-3 py-1 text-sm">
              Page {page} / {totalPages}
            </div>
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1 rounded border text-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
