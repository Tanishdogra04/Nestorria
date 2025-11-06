import React, { useState, useMemo } from "react";
import { useAppContext } from "../context/AppContext";
import Item from "../components/Item";

const Listing = () => {
  const { properties } = useAppContext(); // you’re probably importing dummyProperties here

  // State for filters
  const [sortOption, setSortOption] = useState("Relevant");
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedPrices, setSelectedPrices] = useState([]);

  // Filter data options
  const sortOptions = ["Relevant", "Low to High", "High to Low"];
  const propertyTypes = ["House", "Apartment", "Villa", "Penthouse", "Commercial", "Land Plot", "Townhouse"];
  const priceRange = [
    { label: "0 to 10,000", min: 0, max: 10000 },
    { label: "10,000 to 50,000", min: 10000, max: 50000 },
    { label: "50,000 to 100,000", min: 50000, max: 100000 },
    { label: "100,000 to 500,000", min: 100000, max: 500000 },
  ];

  // Handle checkbox filters
  const handleTypeChange = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handlePriceChange = (label) => {
    setSelectedPrices((prev) =>
      prev.includes(label) ? prev.filter((p) => p !== label) : [...prev, label]
    );
  };

  // Filtering & Sorting Logic
  const filteredProperties = useMemo(() => {
    if (!properties) return [];

    let filtered = [...properties];

    // Filter by Property Type
    if (selectedTypes.length > 0) {
      filtered = filtered.filter((p) => selectedTypes.includes(p.propertyType));
    }

    // Filter by Price Range (using sale price)
    if (selectedPrices.length > 0) {
      filtered = filtered.filter((p) => {
        const salePrice = Number(p.price?.sale || 0);
        return selectedPrices.some((label) => {
          const range = priceRange.find((r) => r.label === label);
          return salePrice >= range.min && salePrice <= range.max;
        });
      });
    }

    // Sorting
    if (sortOption === "Low to High") {
      filtered.sort((a, b) => a.price.sale - b.price.sale);
    } else if (sortOption === "High to Low") {
      filtered.sort((a, b) => b.price.sale - a.price.sale);
    }

    return filtered;
  }, [properties, selectedTypes, selectedPrices, sortOption]);

  // Reset Filters
  const clearFilters = () => {
    setSortOption("Relevant");
    setSelectedTypes([]);
    setSelectedPrices([]);
  };

  return (
    <div className="bg-gradient-to-r from-[#fffbee] to-white py-28">
      <div className="max-padd-container flex flex-col sm:flex-row gap-8 mb-16">
        {/* Left Filter Section */}
        <div className="bg-secondary/10 ring-1 ring-slate-900/5 p-4 sm:min-w-60 sm:h-[600px] rounded-xl">
          {/* Sort by Price */}
          <div className="py-3 mt-4">
            <h5 className="h5 mb-3">Sort By</h5>
            <select
              className="bg-secondary/10 border border-slate-900/10 outline-none text-gray-700 medium-14 h-8 w-full rounded px-2"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              {sortOptions.map((sort, index) => (
                <option key={index} value={sort}>
                  {sort}
                </option>
              ))}
            </select>
          </div>

          {/* Property Type */}
          <div className="py-3 mt-4">
            <h5 className="h5 mb-3">Property Type</h5>
            {propertyTypes.map((type) => (
              <label key={type} className="flex gap-2 medium-14 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type)}
                  onChange={() => handleTypeChange(type)}
                />
                {type}
              </label>
            ))}
          </div>

          {/* Price Range */}
          <div className="py-3 mt-2">
            <h5 className="h5 mb-3">Price Range</h5>
            {priceRange.map((range) => (
              <label key={range.label} className="flex gap-2 medium-14 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedPrices.includes(range.label)}
                  onChange={() => handlePriceChange(range.label)}
                />
                ₹{range.label}
              </label>
            ))}
          </div>

          {/* Clear Filters Button */}
          <button
            onClick={clearFilters}
            className="mt-6 bg-yellow-500 text-white text-sm px-4 py-1 rounded-md hover:bg-yellow-600 transition"
          >
            Clear Filters
          </button>
        </div>

        {/* Right Section */}
        <div className="flex-1">
          {filteredProperties?.length > 0 ? (
            <div className="grid gap-6 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
              {filteredProperties.map((property) => (
                <Item key={property._id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 mt-20">No match found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Listing;
