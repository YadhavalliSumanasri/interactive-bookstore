import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectFilterState,
  selectPaginatedBooks,
  setSearchQuery,
  setCategory,
  setSortBy,
  setViewMode,
  setCurrentPage,
  resetFilters,
  setAllFiltersFromParams,
} from '../store/slices/filterSlice';
import {
  openMobileFilter,
  closeMobileFilter,
  selectIsMobileFilterOpen,
} from '../store/slices/uiSlice';
import { CATEGORIES } from '../data/books';
import FilterPanel from '../components/books/FilterPanel';
import BookGrid from '../components/books/BookGrid';
import SearchBar from '../components/books/SearchBar';
import Drawer from '../components/common/Drawer';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import './BookListing.css';

export default function BookListing() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useSelector(selectFilterState);
  const { books, totalCount, totalPages, currentPage } = useSelector(selectPaginatedBooks);
  const isMobileFilterOpen = useSelector(selectIsMobileFilterOpen);

  const [isLoading, setIsLoading] = useState(true);

  // Sync from URL search params on mount
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');
    const sortParam = searchParams.get('sort');
    const pageParam = searchParams.get('page');

    const updates = {};
    if (categoryParam) updates.category = categoryParam;
    if (searchParam) updates.searchQuery = searchParam;
    if (sortParam) updates.sortBy = sortParam;
    if (pageParam) updates.currentPage = Number(pageParam) || 1;

    if (Object.keys(updates).length > 0) {
      dispatch(setAllFiltersFromParams(updates));
    }

    const timer = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  // Sync state to URL search params
  useEffect(() => {
    const params = {};
    if (filters.category && filters.category !== 'all') params.category = filters.category;
    if (filters.searchQuery) params.search = filters.searchQuery;
    if (filters.sortBy && filters.sortBy !== 'featured') params.sort = filters.sortBy;
    if (filters.currentPage > 1) params.page = String(filters.currentPage);

    setSearchParams(params, { replace: true });
  }, [filters.category, filters.searchQuery, filters.sortBy, filters.currentPage, setSearchParams]);

  const handleSearchChange = (term) => {
    dispatch(setSearchQuery(term));
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRemoveChip = (type) => {
    if (type === 'category') dispatch(setCategory('all'));
    if (type === 'search') dispatch(setSearchQuery(''));
  };

  // Check if any filters are active
  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.searchQuery !== '' ||
    filters.minRating > 0 ||
    filters.inStockOnly ||
    filters.priceRange[1] < 60;

  const currentCategoryName =
    CATEGORIES.find((c) => c.id === filters.category)?.name || 'All Categories';

  return (
    <div className="book-listing-page container animate-fade-in">
      <Breadcrumbs items={[{ label: 'Catalog', to: '/books' }, { label: currentCategoryName }]} />

      <div className="listing-top-bar">
        <div className="listing-title-group">
          <h1 className="listing-page-title">Explore Catalog</h1>
          <p className="listing-count-tag">
            Showing <strong>{totalCount}</strong> {totalCount === 1 ? 'volume' : 'volumes'}
            {filters.searchQuery && ` for "${filters.searchQuery}"`}
          </p>
        </div>

        <div className="listing-controls-row">
          {/* Mobile Filter Drawer Button */}
          <button
            type="button"
            className="mobile-filter-trigger-btn"
            onClick={() => dispatch(openMobileFilter())}
          >
            ⚙️ Filters {hasActiveFilters && '•'}
          </button>

          {/* Sort Dropdown */}
          <div className="sort-dropdown-box">
            <label htmlFor="sort-select" className="sort-label">Sort:</label>
            <select
              id="sort-select"
              value={filters.sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
              className="sort-select"
            >
              <option value="featured">Curator's Picks</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
              <option value="title-asc">Title: A to Z</option>
              <option value="newest">Newest Editions</option>
            </select>
          </div>

          {/* View Mode Toggle (Grid / List) */}
          <div className="view-mode-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={`view-btn ${filters.viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => dispatch(setViewMode('grid'))}
              title="Grid View"
              aria-label="Grid view"
            >
              田
            </button>
            <button
              type="button"
              className={`view-btn ${filters.viewMode === 'list' ? 'active' : ''}`}
              onClick={() => dispatch(setViewMode('list'))}
              title="List View"
              aria-label="List view"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Real-time search inside listing */}
      <div className="listing-search-row">
        <SearchBar
          value={filters.searchQuery}
          onChange={handleSearchChange}
          placeholder="Filter volumes by title, author, or keyword..."
        />
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="active-chips-strip">
          <span className="chips-label">Active filters:</span>
          {filters.category !== 'all' && (
            <span className="filter-chip">
              Category: {currentCategoryName}
              <button
                type="button"
                onClick={() => handleRemoveChip('category')}
                aria-label="Remove category filter"
              >
                ✕
              </button>
            </span>
          )}
          {filters.searchQuery && (
            <span className="filter-chip">
              Search: "{filters.searchQuery}"
              <button
                type="button"
                onClick={() => handleRemoveChip('search')}
                aria-label="Remove search filter"
              >
                ✕
              </button>
            </span>
          )}
          {filters.priceRange[1] < 60 && (
            <span className="filter-chip">
              Max ${filters.priceRange[1]}
            </span>
          )}
          {filters.minRating > 0 && (
            <span className="filter-chip">
              ★ {filters.minRating}+
            </span>
          )}
          {filters.inStockOnly && (
            <span className="filter-chip">
              In-Stock Only
            </span>
          )}
          <button
            type="button"
            className="clear-all-chips-btn"
            onClick={() => dispatch(resetFilters())}
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main Content Layout (Sidebar + Grid) */}
      <div className="listing-layout-grid">
        <div className="desktop-filter-sidebar">
          <FilterPanel />
        </div>

        <main className="listing-books-area" id="main-content">
          <BookGrid
            books={books}
            isLoading={isLoading}
            viewMode={filters.viewMode}
            onResetFilters={() => dispatch(resetFilters())}
          />

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="pagination-bar">
              <button
                type="button"
                className="page-nav-btn"
                disabled={currentPage <= 1}
                onClick={() => {
                  dispatch(setCurrentPage(currentPage - 1));
                  handleScrollToTop();
                }}
              >
                ← Previous
              </button>

              <div className="page-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    className={`page-num-btn ${pageNum === currentPage ? 'active' : ''}`}
                    onClick={() => {
                      dispatch(setCurrentPage(pageNum));
                      handleScrollToTop();
                    }}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="page-nav-btn"
                disabled={currentPage >= totalPages}
                onClick={() => {
                  dispatch(setCurrentPage(currentPage + 1));
                  handleScrollToTop();
                }}
              >
                Next →
              </button>
            </div>
          )}

          {/* Back to top button */}
          <div className="back-to-top-box">
            <button
              type="button"
              className="back-to-top-btn"
              onClick={handleScrollToTop}
            >
              ↑ Back to top
            </button>
          </div>
        </main>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer
        isOpen={isMobileFilterOpen}
        onClose={() => dispatch(closeMobileFilter())}
        title="Refine Catalog"
        position="bottom"
      >
        <div className="mobile-drawer-inner">
          <FilterPanel onApplyMobile={() => dispatch(closeMobileFilter())} />
        </div>
      </Drawer>
    </div>
  );
}
