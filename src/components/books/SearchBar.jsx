import React, { useState, useEffect } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import './SearchBar.css';

export default function SearchBar({
  value = '',
  onChange,
  placeholder = 'Search by book title or author...',
  className = '',
}) {
  const [internalVal, setInternalVal] = useState(value);
  const debounced = useDebounce(internalVal, 300);

  useEffect(() => {
    setInternalVal(value);
  }, [value]);

  useEffect(() => {
    if (onChange && debounced !== value) {
      onChange(debounced);
    }
  }, [debounced, onChange, value]);

  return (
    <div className={`search-bar-box ${className}`}>
      <span className="search-bar-icon" aria-hidden="true">
        🔍
      </span>
      <input
        type="text"
        className="search-bar-input"
        placeholder={placeholder}
        value={internalVal}
        onChange={(e) => setInternalVal(e.target.value)}
        aria-label="Search catalog"
      />
      {internalVal && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={() => {
            setInternalVal('');
            if (onChange) onChange('');
          }}
          aria-label="Clear search query"
        >
          ✕
        </button>
      )}
    </div>
  );
}
