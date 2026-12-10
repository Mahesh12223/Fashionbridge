import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setPriceRange,
  toggleSizeFilter,
  toggleColorFilter,
  setMinRating,
  setInStockOnly,
  resetFilters,
} from "../../redux/slices/productsSlice";
import { SlidersHorizontal, RotateCcw, Check } from "lucide-react";

const AVAILABLE_SIZES = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "38R",
  "40R",
  "42R",
  "4Y",
  "6Y",
  "8Y",
  "10Y",
  "One Size",
];

const AVAILABLE_COLORS = [
  "Navy",
  "Charcoal",
  "White",
  "Black",
  "Camel",
  "Emerald Green",
  "Champagne Gold",
  "Khaki",
  "Wine Red",
  "Sky Blue",
  "Beige",
];

export const ProductFilters = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.products.filters);

  return (
    <aside className="filters-sidebar">
      <div className="filters-header">
        <h3>
          <SlidersHorizontal size={18} /> Filters
        </h3>
        <button
          type="button"
          onClick={() => dispatch(resetFilters())}
          className="clear-filters-btn"
        >
          Reset All
        </button>
      </div>

      {/* Max Price Range Slider */}
      <div className="filter-group">
        <div className="filter-group-title">
          <span>Max Price</span>
          <span style={{ color: "var(--color-primary)", fontWeight: 700 }}>
            ₹{filters.priceRange[1]}
          </span>
        </div>
        <div className="price-slider-box">
          <input
            type="range"
            min="30"
            max="5000"
            step="10"
            value={filters.priceRange[1]}
            onChange={(e) =>
              dispatch(setPriceRange([0, Number(e.target.value)]))
            }
            className="price-range-slider"
          />
          <div className="price-range-labels">
            <span>₹30</span>
            <span>₹5000</span>
          </div>
        </div>
      </div>

      {/* Sizes */}
      <div className="filter-group">
        <div className="filter-group-title">Sizes</div>
        <div className="size-chips-grid">
          {AVAILABLE_SIZES.map((sz) => {
            const isActive = filters.selectedSizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                className={`size-chip ${isActive ? "active" : ""}`}
                onClick={() => dispatch(toggleSizeFilter(sz))}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colors */}
      <div className="filter-group">
        <div className="filter-group-title">Colors</div>
        <div className="color-swatches-list">
          {AVAILABLE_COLORS.map((clr) => {
            const isActive = filters.selectedColors.includes(clr);
            return (
              <button
                key={clr}
                type="button"
                className={`color-swatch-pill ${isActive ? "active" : ""}`}
                onClick={() => dispatch(toggleColorFilter(clr))}
              >
                {isActive && (
                  <Check
                    size={12}
                    style={{ display: "inline", marginRight: 4 }}
                  />
                )}
                {clr}
              </button>
            );
          })}
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="filter-group">
        <div className="filter-group-title">Customer Rating</div>
        <div
          style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}
        >
          {[
            { stars: 4.5, label: "4.5★ & Above" },
            { stars: 4.0, label: "4.0★ & Above" },
            { stars: 0, label: "All Ratings" },
          ].map((r) => (
            <label
              key={r.stars}
              style={{
                fontSize: "0.85rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                cursor: "pointer",
              }}
            >
              <input
                type="radio"
                name="minRating"
                checked={filters.minRating === r.stars}
                onChange={() => dispatch(setMinRating(r.stars))}
                style={{ accentColor: "var(--color-primary)" }}
              />
              {r.label}
            </label>
          ))}
        </div>
      </div>

      {/* In Stock Only */}
      <div className="filter-group" style={{ borderBottom: "none" }}>
        <label className="stock-toggle-label">
          <span>In-Stock Only</span>
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => dispatch(setInStockOnly(e.target.checked))}
            style={{
              width: "16px",
              height: "16px",
              accentColor: "var(--color-primary)",
            }}
          />
        </label>
      </div>
    </aside>
  );
};

export default ProductFilters;
