import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { apiFetch } from "../../utils/api";

/**
 * AddProperty - form to create a property
 *
 * Basic validations included. Replace onSubmit with API call.
 */

const initial = {
  title: "",
  description: "",
  price: "",
  location: "",
  bedrooms: 1,
  bathrooms: 1,
  area: "",
  amenities: "",
};

export default function AddProperty() {
  const { refreshProperties } = useAppContext();
  const [form, setForm] = useState(initial);
  const [images, setImages] = useState([]); // store previews
  const [submitting, setSubmitting] = useState(false);

  const handleImage = (e) => {
    const files = Array.from(e.target.files || []);
    const mapped = files.slice(0, 6).map((f) => ({
      file: f,
      preview: URL.createObjectURL(f),
      name: f.name,
    }));
    setImages((prev) => [...prev, ...mapped]);
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // simple validation
    if (!form.title || !form.price) {
      alert("Please fill title and price");
      return;
    }
    setSubmitting(true);

    // Prepare FormData
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    fd.append("city", form.location || "");
    images.forEach((img, i) => fd.append("images", img.file));

    try {
      const agencies = await apiFetch("/agencies");
      const firstAgencyId = agencies?.[0]?._id;

      if (!firstAgencyId) {
        setSubmitting(false);
        alert("No agency found. Please register an agency first.");
        return;
      }

      fd.append("agencyId", firstAgencyId);

      await apiFetch("/properties", {
        method: "POST",
        body: fd,
      });

      await refreshProperties();
      setSubmitting(false);
      alert("Property added successfully.");
      setForm(initial);
      setImages([]);
    } catch (error) {
      setSubmitting(false);
      alert(error.message || "Failed to add property.");
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Add Property</h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white border p-4 rounded-lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium">Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border rounded-md"
              placeholder="e.g. Cozy Cottage near river"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Price (per night)</label>
            <input
              name="price"
              value={form.price}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border rounded-md"
              placeholder="e.g. 3500"
              type="number"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Location</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border rounded-md"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Area (sq ft)</label>
            <input
              name="area"
              value={form.area}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border rounded-md"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Bedrooms</label>
            <input
              name="bedrooms"
              value={form.bedrooms}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border rounded-md"
              type="number"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Bathrooms</label>
            <input
              name="bathrooms"
              value={form.bathrooms}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border rounded-md"
              type="number"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium">Short description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="4"
            className="mt-1 block w-full px-3 py-2 border rounded-md"
          />
        </div>

        <div>
          <label className="text-sm font-medium">
            Amenities (comma separated)
          </label>
          <input
            name="amenities"
            value={form.amenities}
            onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 border rounded-md"
            placeholder="WiFi, Parking, Kitchen"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Images (up to 6)</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImage}
            className="mt-2"
          />
          <div className="mt-3 flex gap-3 flex-wrap">
            {images.map((img, i) => (
              <div
                key={i}
                className="w-28 h-20 border rounded overflow-hidden relative"
              >
                <img
                  src={img.preview}
                  alt={img.name}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute top-1 right-1 bg-white/80 rounded-full p-1 text-xs"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className={`px-4 py-2 rounded-md text-white ${submitting ? "bg-gray-400" : "bg-blue-600"}`}
          >
            {submitting ? "Adding..." : "Add Property"}
          </button>

          <button
            type="button"
            onClick={() => {
              setForm(initial);
              setImages([]);
            }}
            className="px-4 py-2 rounded-md border"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
