import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectFilterState,
  setCategory,
  setPriceRange,
  setMinRating,
  setInStockOnly,
  resetFilters,
} from '../../store/slices/filterSlice';
import { CATEGORIES } from '../../data/books';
import { formatCurrency } from '../../utils/formatters';
import Button from '../common/Button';
import './FilterPanel.css';

export default function FilterPanel({ className = '', onApplyMobile }) {
  const dispatch = useDispatch();
  const filters = useSelector(selectFilterState);

  const [minPrice, maxPrice] = filters.priceRange;

  const handlePriceChange = (e) => {
    dispatch(setPriceRange([minPrice, Number(e.target.value)]));
  };

  return (
    <aside className={`filter-panel ${className}`} aria-label="Book catalog filters">
      <div className="filter-panel-header">
        <h3 className="filter-panel-title">Filters</h3>
        <button
          type="button"
          className="reset-filters-btn"
          onClick={() => dispatch(resetFilters())}
        >
          Reset All
        </button>
      </div>

      {/* Category Section */}
      <div className="filter-section">
        <h4 className="filter-heading">Category</h4>
        <div className="filter-categories-list">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-category-btn ${
                filters.category === cat.id ? 'is-active' : ''
              }`}
              onClick={() => dispatch(setCategory(cat.id))}
            >
              <span className="cat-icon">{cat.icon}</span>
              <span className="cat-name">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="filter-section">
        <div className="filter-heading-row">
          <h4 className="filter-heading">Price Range</h4>
          <span className="price-range-badge">Up to {formatCurrency(maxPrice)}</span>
        </div>
        <input
          type="range"
          min="10"
          max="60"
          step="2"
          value={maxPrice}
          onChange={handlePriceChange}
          className="price-slider"
          aria-label="Filter by maximum price"
        />
        <div className="price-range-labels">
          <span>$10</span>
          <span>$35</span>
          <span>$60</span>
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="filter-section">
        <h4 className="filter-heading">Minimum Rating</h4>
        <div className="rating-filter-options">
          {[
            { val: 0, label: 'All Ratings' },
            { val: 4.0, label: '★ 4.0 & above' },
            { val: 4.5, label: '★ 4.5 & above' },
            { val: 4.8, label: '★ 4.8 & above' },
          ].map((item) => (
            <label key={item.val} className="radio-label">
              <input
                type="radio"
                name="minRating"
                value={item.val}
                checked={filters.minRating === item.val}
                onChange={() => dispatch(setMinRating(item.val))}
              />
              <span className="radio-custom" />
              <span className="radio-text">{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability / In-stock only */}
      <div className="filter-section">
        <h4 className="filter-heading">Availability</h4>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => dispatch(setInStockOnly(e.target.checked))}
          />
          <span className="checkbox-custom" />
          <span className="checkbox-text">In-Stock Only</span>
        </label>
      </div>

      {onApplyMobile && (
        <div className="mobile-filter-apply">
          <Button variant="primary" size="md" fullWidth onClick={onApplyMobile}>
            View Results
          </Button>
        </div>
      )}
    </aside>
  );
}
