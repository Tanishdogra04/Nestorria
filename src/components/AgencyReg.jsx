import React, { useState, useRef } from "react";
import { apiFetch } from "../utils/api";

/**
 * AgencyReg.jsx
 * Agency registration form component (responsive, accessible, Tailwind).
 *
 * Usage:
 *  <AgencyReg />
 *
 * Connected to backend agency registration API.
 */

const initialForm = {
  agencyName: "",
  ownerName: "",
  email: "",
  phone: "",
  password: "",
  website: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  description: "",
  isAgree: false,
};

const MAX_LOGO_SIZE = 2 * 1024 * 1024; // 2 MB
const MAX_DOC_SIZE = 5 * 1024 * 1024; // 5 MB

export default function AgencyReg() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [logoPreview, setLogoPreview] = useState(null);
  const [logoFile, setLogoFile] = useState(null);
  const [docFiles, setDocFiles] = useState([]); // array of { file, name }
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const fileInputRef = useRef();
  const docsInputRef = useRef();

  // Simple validators
  const validators = {
    required: (val) => (val ? null : "This field is required."),
    email: (val) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? null : "Enter a valid email.",
    phone: (val) =>
      /^[6-9]\d{9}$/.test(val) ? null : "Enter a valid 10-digit phone no.",
    pincode: (val) => (/^\d{6}$/.test(val) ? null : "Enter a 6-digit pincode."),
    password: (val) =>
      val.length >= 8 ? null : "Password must be at least 8 characters.",
    website: (val) =>
      !val || /^(https?:\/\/)?([\w\d-]+\.)+([a-z]{2,})(\/.*)?$/i.test(val)
        ? null
        : "Enter a valid website URL.",
  };

  const validateAll = () => {
    const e = {};
    // required fields
    [
      "agencyName",
      "ownerName",
      "email",
      "phone",
      "password",
      "address",
      "city",
      "state",
      "pincode",
    ].forEach((k) => {
      const v = form[k];
      const r = validators.required(v);
      if (r) e[k] = r;
    });

    // field-specific
    if (!e.email) {
      const r = validators.email(form.email);
      if (r) e.email = r;
    }
    if (!e.phone) {
      const r = validators.phone(form.phone);
      if (r) e.phone = r;
    }
    if (!e.pincode) {
      const r = validators.pincode(form.pincode);
      if (r) e.pincode = r;
    }
    if (!e.password) {
      const r = validators.password(form.password);
      if (r) e.password = r;
    }
    if (form.website) {
      const r = validators.website(form.website);
      if (r) e.website = r;
    }
    if (!form.isAgree) e.isAgree = "You must agree to the terms.";

    // file validations
    if (!logoFile) e.logo = "Please upload agency logo (PNG/JPG up to 2MB).";
    if (docFiles.length === 0)
      e.documents = "Please upload at least one document (GST/PAN).";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Handlers
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleLogo = (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpe?g)$/.test(file.type)) {
      setErrors((s) => ({ ...s, logo: "Logo must be PNG or JPG." }));
      return;
    }
    if (file.size > MAX_LOGO_SIZE) {
      setErrors((s) => ({ ...s, logo: "Logo file too large. Max 2MB." }));
      return;
    }
    setLogoFile(file);
    setErrors((s) => ({ ...s, logo: undefined }));

    // preview
    const reader = new FileReader();
    reader.onload = () => setLogoPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleDocs = (ev) => {
    const files = Array.from(ev.target.files || []);
    if (!files.length) return;

    const invalid = files.find(
      (f) => !/^(application\/pdf|image\/(png|jpe?g))$/.test(f.type),
    );
    if (invalid) {
      setErrors((s) => ({ ...s, documents: "Docs must be PDF/PNG/JPG." }));
      return;
    }
    const tooLarge = files.find((f) => f.size > MAX_DOC_SIZE);
    if (tooLarge) {
      setErrors((s) => ({ ...s, documents: "Each doc max 5MB." }));
      return;
    }

    const mapped = files.map((f) => ({ file: f, name: f.name }));
    setDocFiles(mapped);
    setErrors((s) => ({ ...s, documents: undefined }));
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setStatusMessage(null);

    if (!validateAll()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitting(true);
    setErrors({}); // clear transient errors

    try {
      // Prepare payload (FormData if uploading)
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (logoFile) fd.append("logo", logoFile);
      docFiles.forEach((d, i) => fd.append(`document_${i}`, d.file));

      fd.append("clerkId", "demo_user_001");

      const resp = await apiFetch("/agencies", {
        method: "POST",
        body: fd,
      });

      // success
      setStatusMessage({
        type: "success",
        text: `Registration successful — ID: ${resp.id}`,
      });

      // reset form (but keep logo preview maybe)
      setForm(initialForm);
      setLogoPreview(null);
      setLogoFile(null);
      setDocFiles([]);
      if (fileInputRef.current) fileInputRef.current.value = "";
      if (docsInputRef.current) docsInputRef.current.value = "";
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err.message || "Failed to register.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white shadow-md rounded-xl p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-2">
          Agency Registration
        </h1>
        <p className="text-sm text-gray-600 mb-6">
          Create your agency account. We will review documents and contact you
          for verification.
        </p>

        {statusMessage && (
          <div
            role="status"
            className={`mb-4 p-3 rounded-md text-sm ${
              statusMessage.type === "success"
                ? "bg-green-50 text-green-800"
                : "bg-red-50 text-red-800"
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Agency + Owner row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                className="block text-sm font-medium mb-1"
                htmlFor="agencyName"
              >
                Agency name <span className="text-red-500">*</span>
              </label>
              <input
                id="agencyName"
                name="agencyName"
                value={form.agencyName}
                onChange={handleChange}
                className={`block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring ${
                  errors.agencyName
                    ? "border-red-300 focus:ring-red-200"
                    : "border-gray-200 focus:ring-blue-200"
                }`}
                placeholder="e.g., Mountain Stay Pvt Ltd."
                aria-invalid={!!errors.agencyName}
                aria-describedby={
                  errors.agencyName ? "err-agencyName" : undefined
                }
              />
              {errors.agencyName && (
                <p id="err-agencyName" className="text-xs text-red-600 mt-1">
                  {errors.agencyName}
                </p>
              )}
            </div>

            <div>
              <label
                className="block text-sm font-medium mb-1"
                htmlFor="ownerName"
              >
                Owner name <span className="text-red-500">*</span>
              </label>
              <input
                id="ownerName"
                name="ownerName"
                value={form.ownerName}
                onChange={handleChange}
                className={`block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring ${
                  errors.ownerName
                    ? "border-red-300 focus:ring-red-200"
                    : "border-gray-200 focus:ring-blue-200"
                }`}
                placeholder="Full name"
                aria-invalid={!!errors.ownerName}
                aria-describedby={
                  errors.ownerName ? "err-ownerName" : undefined
                }
              />
              {errors.ownerName && (
                <p id="err-ownerName" className="text-xs text-red-600 mt-1">
                  {errors.ownerName}
                </p>
              )}
            </div>
          </div>

          {/* Contact row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="email">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className={`block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring ${
                  errors.email
                    ? "border-red-300 focus:ring-red-200"
                    : "border-gray-200 focus:ring-blue-200"
                }`}
                placeholder="agency@example.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "err-email" : undefined}
              />
              {errors.email && (
                <p id="err-email" className="text-xs text-red-600 mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="phone">
                Phone <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                className={`block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring ${
                  errors.phone
                    ? "border-red-300 focus:ring-red-200"
                    : "border-gray-200 focus:ring-blue-200"
                }`}
                placeholder="10-digit number"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "err-phone" : undefined}
              />
              {errors.phone && (
                <p id="err-phone" className="text-xs text-red-600 mt-1">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label
                className="block text-sm font-medium mb-1"
                htmlFor="password"
              >
                Password <span className="text-red-500">*</span>
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                className={`block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring ${
                  errors.password
                    ? "border-red-300 focus:ring-red-200"
                    : "border-gray-200 focus:ring-blue-200"
                }`}
                placeholder="At least 8 characters"
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? "err-password" : undefined}
              />
              {errors.password && (
                <p id="err-password" className="text-xs text-red-600 mt-1">
                  {errors.password}
                </p>
              )}
            </div>
          </div>

          {/* Website */}
          <div className="mt-4">
            <label className="block text-sm font-medium mb-1" htmlFor="website">
              Website
            </label>
            <input
              id="website"
              name="website"
              value={form.website}
              onChange={handleChange}
              className={`block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring ${
                errors.website
                  ? "border-red-300 focus:ring-red-200"
                  : "border-gray-200 focus:ring-blue-200"
              }`}
              placeholder="https://"
              aria-invalid={!!errors.website}
              aria-describedby={errors.website ? "err-website" : undefined}
            />
            {errors.website && (
              <p id="err-website" className="text-xs text-red-600 mt-1">
                {errors.website}
              </p>
            )}
          </div>

          {/* Address */}
          <div className="mt-4">
            <label className="block text-sm font-medium mb-1" htmlFor="address">
              Address <span className="text-red-500">*</span>
            </label>
            <textarea
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              rows="3"
              className={`block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring ${
                errors.address
                  ? "border-red-300 focus:ring-red-200"
                  : "border-gray-200 focus:ring-blue-200"
              }`}
              placeholder="Street, area, landmark"
              aria-invalid={!!errors.address}
              aria-describedby={errors.address ? "err-address" : undefined}
            />
            {errors.address && (
              <p id="err-address" className="text-xs text-red-600 mt-1">
                {errors.address}
              </p>
            )}
          </div>

          {/* City / State / Pincode */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="city">
                City <span className="text-red-500">*</span>
              </label>
              <input
                id="city"
                name="city"
                value={form.city}
                onChange={handleChange}
                className={`block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring ${
                  errors.city
                    ? "border-red-300 focus:ring-red-200"
                    : "border-gray-200 focus:ring-blue-200"
                }`}
                aria-invalid={!!errors.city}
                aria-describedby={errors.city ? "err-city" : undefined}
              />
              {errors.city && (
                <p id="err-city" className="text-xs text-red-600 mt-1">
                  {errors.city}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="state">
                State <span className="text-red-500">*</span>
              </label>
              <input
                id="state"
                name="state"
                value={form.state}
                onChange={handleChange}
                className={`block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring ${
                  errors.state
                    ? "border-red-300 focus:ring-red-200"
                    : "border-gray-200 focus:ring-blue-200"
                }`}
                aria-invalid={!!errors.state}
                aria-describedby={errors.state ? "err-state" : undefined}
              />
              {errors.state && (
                <p id="err-state" className="text-xs text-red-600 mt-1">
                  {errors.state}
                </p>
              )}
            </div>

            <div>
              <label
                className="block text-sm font-medium mb-1"
                htmlFor="pincode"
              >
                Pincode <span className="text-red-500">*</span>
              </label>
              <input
                id="pincode"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                className={`block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring ${
                  errors.pincode
                    ? "border-red-300 focus:ring-red-200"
                    : "border-gray-200 focus:ring-blue-200"
                }`}
                placeholder="6 digits"
                aria-invalid={!!errors.pincode}
                aria-describedby={errors.pincode ? "err-pincode" : undefined}
              />
              {errors.pincode && (
                <p id="err-pincode" className="text-xs text-red-600 mt-1">
                  {errors.pincode}
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="mt-4">
            <label
              className="block text-sm font-medium mb-1"
              htmlFor="description"
            >
              Short description
            </label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              className="block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring border-gray-200 focus:ring-blue-200"
              placeholder="Describe your agency in 1-2 lines"
            />
          </div>

          {/* Files: Logo + Documents */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Agency Logo <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-3">
                <div className="w-24 h-24 bg-gray-50 rounded-md flex items-center justify-center border">
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      alt="logo preview"
                      className="w-full h-full object-contain p-1 rounded-md"
                    />
                  ) : (
                    <span className="text-xs text-gray-400">No logo</span>
                  )}
                </div>
                <div className="flex-1">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png, image/jpeg"
                    onChange={handleLogo}
                    aria-describedby={errors.logo ? "err-logo" : undefined}
                  />
                  {errors.logo && (
                    <p id="err-logo" className="text-xs text-red-600 mt-1">
                      {errors.logo}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    PNG / JPG. Max 2MB.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Documents (GST / PAN) <span className="text-red-500">*</span>
              </label>
              <input
                ref={docsInputRef}
                type="file"
                multiple
                accept="application/pdf,image/png,image/jpeg"
                onChange={handleDocs}
                aria-describedby={
                  errors.documents ? "err-documents" : undefined
                }
              />
              {errors.documents && (
                <p id="err-documents" className="text-xs text-red-600 mt-1">
                  {errors.documents}
                </p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                PDF / PNG / JPG. Each file up to 5MB.
              </p>

              {docFiles.length > 0 && (
                <ul className="mt-2 text-sm space-y-1">
                  {docFiles.map((d, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-xs font-mono truncate">
                        {d.name}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Terms */}
          <div className="mt-4 flex items-start gap-2">
            <input
              id="agree"
              name="isAgree"
              type="checkbox"
              checked={form.isAgree}
              onChange={handleChange}
            />
            <label htmlFor="agree" className="text-sm">
              I confirm that the information provided is accurate and I agree to
              the{" "}
              <a href="/terms" className="text-blue-600 underline">
                terms & conditions
              </a>
              .
            </label>
          </div>
          {errors.isAgree && (
            <p className="text-xs text-red-600 mt-1">{errors.isAgree}</p>
          )}

          {/* Actions */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={submitting}
              className={`w-full sm:w-auto px-5 py-2 rounded-md text-white font-medium ${
                submitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {submitting ? "Registering…" : "Create Agency Account"}
            </button>

            <button
              type="button"
              onClick={() => {
                setForm(initialForm);
                setErrors({});
                setLogoPreview(null);
                setLogoFile(null);
                setDocFiles([]);
                if (fileInputRef.current) fileInputRef.current.value = "";
                if (docsInputRef.current) docsInputRef.current.value = "";
                setStatusMessage(null);
              }}
              className="w-full sm:w-auto px-5 py-2 rounded-md border text-sm"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
