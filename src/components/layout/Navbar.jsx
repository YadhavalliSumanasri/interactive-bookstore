import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartTotalCount } from '../../store/slices/cartSlice';
import { selectWishlistCount } from '../../store/slices/wishlistSlice';
import { selectAuthUser, selectIsAuthenticated, logout } from '../../store/slices/authSlice';
import {
  selectTheme,
  toggleTheme,
  openMiniCart,
  toggleMobileMenu,
  closeMobileMenu,
  selectIsMobileMenuOpen,
  addToast,
} from '../../store/slices/uiSlice';
import { CATEGORIES, BOOKS } from '../../data/books';
import { useDebounce } from '../../hooks/useDebounce';
import BookCover from '../books/BookCover';
import { formatCurrency } from '../../utils/formatters';
import './Navbar.css';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartCount = useSelector(selectCartTotalCount);
  const wishlistCount = useSelector(selectWishlistCount);
  const user = useSelector(selectAuthUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const theme = useSelector(selectTheme);
  const isMobileMenuOpen = useSelector(selectIsMobileMenuOpen);

  const [searchVal, setSearchVal] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [cartAnimate, setCartAnimate] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  const searchInputRef = useRef(null);
  const searchContainerRef = useRef(null);
  const categoriesRef = useRef(null);

  const debouncedSearch = useDebounce(searchVal, 250);

  // Filter book suggestions for dropdown
  const suggestions = debouncedSearch.trim()
    ? BOOKS.filter(
        (b) =>
          b.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          b.author.toLowerCase().includes(debouncedSearch.toLowerCase())
      ).slice(0, 5)
    : [];

  // Animate cart badge whenever count increases
  useEffect(() => {
    if (cartCount > 0) {
      setCartAnimate(true);
      const timer = setTimeout(() => setCartAnimate(false), 350);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  // Keyboard shortcut '/' to focus search input
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === '/' &&
        document.activeElement.tagName !== 'INPUT' &&
        document.activeElement.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
      if (categoriesRef.current && !categoriesRef.current.contains(e.target)) {
        setIsCategoriesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      setShowSuggestions(false);
      navigate(`/books?search=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  const handleSelectBook = (id) => {
    setShowSuggestions(false);
    setSearchVal('');
    navigate(`/books/${id}`);
  };

  const handleLogout = () => {
    dispatch(logout());
    dispatch(addToast({ message: 'You have been signed out', type: 'info' }));
  };

  return (
    <>
      <header className="navbar-header">
        {/* Top Announcement Bar */}
        <div className="announcement-bar">
          <div className="container announcement-content">
            <span>✨ Free express shipping on all orders over $50 | Use code <strong>WELCOME10</strong> for 10% off</span>
            <div className="announcement-links">
              <Link to="/orders">Track Order</Link>
              <span>•</span>
              <a href="#newsletter">Join Club</a>
            </div>
          </div>
        </div>

        {/* Main Sticky Navigation */}
        <nav className="navbar-main" aria-label="Main Navigation">
          <div className="container navbar-inner">
            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => dispatch(toggleMobileMenu())}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              <span className="hamburger-bar" />
              <span className="hamburger-bar" />
              <span className="hamburger-bar" />
            </button>

            {/* Brand Logo */}
            <Link to="/" className="navbar-brand">
              <div className="brand-icon-box">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="brand-svg"
                >
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  <path d="M12 6h4" />
                  <path d="M12 10h4" />
                </svg>
              </div>
              <div className="brand-text-box">
                <span className="brand-title">ATHENAEUM</span>
                <span className="brand-subtitle">Curated Books</span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="navbar-nav-links">
              <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
                Home
              </NavLink>
              <NavLink to="/books" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Explore Books
              </NavLink>

              {/* Categories Dropdown */}
              <div className="categories-dropdown-container" ref={categoriesRef}>
                <button
                  type="button"
                  className={`nav-link categories-toggle-btn ${isCategoriesOpen ? 'open' : ''}`}
                  onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                  aria-expanded={isCategoriesOpen}
                >
                  Categories <span className="dropdown-caret">▾</span>
                </button>

                {isCategoriesOpen && (
                  <div className="categories-mega-menu">
                    <div className="mega-menu-grid">
                      {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/books?category=${cat.id}`}
                          className="mega-menu-item"
                          onClick={() => setIsCategoriesOpen(false)}
                        >
                          <span className="mega-item-icon">{cat.icon}</span>
                          <span className="mega-item-name">{cat.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Prominent Search Bar with Autosuggest */}
            <div className="navbar-search-section" ref={searchContainerRef}>
              <form onSubmit={handleSearchSubmit} className="navbar-search-form" role="search">
                <span className="search-icon" aria-hidden="true">
                  🔍
                </span>
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search title, author, category... (press '/' to focus)"
                  value={searchVal}
                  onChange={(e) => {
                    setSearchVal(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  className="search-input"
                  aria-label="Search books"
                />
                <kbd className="search-shortcut" title="Press '/' to search">/</kbd>
                {searchVal && (
                  <button
                    type="button"
                    className="clear-search-btn"
                    onClick={() => setSearchVal('')}
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                )}
              </form>

              {/* Live Autosuggest Dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="autosuggest-dropdown">
                  <div className="suggest-header">Matching Books</div>
                  {suggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="suggest-item"
                      onClick={() => handleSelectBook(item.id)}
                    >
                      <div className="suggest-thumb-wrapper" style={{ width: '38px', minWidth: '38px', height: '54px' }}>
                        <BookCover book={item} size="sm" />
                      </div>
                      <div className="suggest-info">
                        <span className="suggest-title">{item.title}</span>
                        <span className="suggest-author">by {item.author}</span>
                      </div>
                      <span className="suggest-price">{formatCurrency(item.price)}</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    className="suggest-all-btn"
                    onClick={handleSearchSubmit}
                  >
                    View all results for "{searchVal}" →
                  </button>
                </div>
              )}
            </div>

            {/* Right Action Controls */}
            <div className="navbar-actions">
              {/* Theme Toggle (Dark/Light) */}
              <button
                type="button"
                className="action-icon-btn"
                onClick={() => dispatch(toggleTheme())}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label="Toggle color theme"
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>

              {/* Wishlist Link */}
              <Link
                to="/wishlist"
                className="action-icon-btn wishlist-btn"
                title="Your Wishlist"
                aria-label={`Wishlist with ${wishlistCount} items`}
              >
                <span className="icon-heart">♡</span>
                {wishlistCount > 0 && (
                  <span className="action-badge">{wishlistCount}</span>
                )}
              </Link>

              {/* Cart Drawer Trigger */}
              <button
                type="button"
                className="action-icon-btn cart-btn"
                onClick={() => dispatch(openMiniCart())}
                title="Open Shopping Cart"
                aria-label={`Shopping cart with ${cartCount} items`}
              >
                <span className="icon-cart">🛒</span>
                {cartCount > 0 && (
                  <span className={`action-badge cart-badge ${cartAnimate ? 'badge-bounce' : ''}`}>
                    {cartCount}
                  </span>
                )}
              </button>

              {/* User Account / Auth */}
              {isAuthenticated ? (
                <div className="user-dropdown-container">
                  <Link to="/orders" className="user-profile-badge" title="View Profile">
                    <span className="user-avatar-circle">
                      {user.name ? user.name[0].toUpperCase() : 'U'}
                    </span>
                    <span className="user-first-name">{user.name?.split(' ')[0]}</span>
                  </Link>
                  <Link to="/orders" className="nav-my-orders-link" title="My Orders">
                    <span>📦</span>
                    <span className="nav-orders-text">My Orders</span>
                  </Link>
                  <button
                    type="button"
                    className="logout-mini-btn"
                    onClick={handleLogout}
                    title="Sign Out"
                    aria-label="Sign out"
                  >
                    ↪
                  </button>
                </div>
              ) : (
                <Link to="/login" className="login-link-btn">
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => dispatch(closeMobileMenu())}>
          <div className="mobile-menu-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <span className="mobile-menu-title">Menu</span>
              <button
                type="button"
                className="mobile-close-btn"
                onClick={() => dispatch(closeMobileMenu())}
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
            <div className="mobile-menu-body">
              <Link
                to="/"
                className="mobile-nav-link"
                onClick={() => dispatch(closeMobileMenu())}
              >
                🏠 Home
              </Link>
              <Link
                to="/books"
                className="mobile-nav-link"
                onClick={() => dispatch(closeMobileMenu())}
              >
                📚 All Books
              </Link>
              <Link
                to="/wishlist"
                className="mobile-nav-link"
                onClick={() => dispatch(closeMobileMenu())}
              >
                ♡ Wishlist ({wishlistCount})
              </Link>
              <Link
                to="/cart"
                className="mobile-nav-link"
                onClick={() => dispatch(closeMobileMenu())}
              >
                🛒 Cart ({cartCount})
              </Link>
              <Link
                to="/orders"
                className="mobile-nav-link"
                onClick={() => dispatch(closeMobileMenu())}
              >
                📦 Order History
              </Link>

              <div className="mobile-categories-list">
                <span className="mobile-section-heading">Categories</span>
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.id}
                    to={c.id === 'all' ? '/books' : `/books?category=${c.id}`}
                    className="mobile-category-item"
                    onClick={() => dispatch(closeMobileMenu())}
                  >
                    <span>{c.icon}</span> {c.name}
                  </Link>
                ))}
              </div>

              <div className="mobile-auth-section">
                {isAuthenticated ? (
                  <button
                    type="button"
                    className="mobile-logout-btn"
                    onClick={() => {
                      handleLogout();
                      dispatch(closeMobileMenu());
                    }}
                  >
                    Sign Out ({user.name})
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="mobile-login-btn"
                    onClick={() => dispatch(closeMobileMenu())}
                  >
                    Sign In / Register
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
