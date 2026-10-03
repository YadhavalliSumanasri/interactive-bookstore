import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  selectFeaturedBooks,
  selectBestsellers,
  selectNewArrivals,
} from '../store/slices/booksSlice';
import { CATEGORIES } from '../data/books';
import BookCarousel from '../components/books/BookCarousel';
import SearchBar from '../components/books/SearchBar';
import Button from '../components/common/Button';
import BookCover from '../components/books/BookCover';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const featuredBooks = useSelector(selectFeaturedBooks);
  const bestsellers = useSelector(selectBestsellers);
  const newArrivals = useSelector(selectNewArrivals);

  const handleHeroSearch = (query) => {
    if (query.trim()) {
      navigate(`/books?search=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="hero-badge">✦ Curated Sanctuary for Bibliophiles</span>
            <h1 className="hero-headline">
              Stories that shape thought, wisdom, and imagination.
            </h1>
            <p className="hero-description">
              Step into an elevated digital reading sanctuary. Explore thousands of hand-selected
              classics, profound philosophies, award-winning science fiction, and modern engineering
              craft.
            </p>

            {/* Prominent Search in Hero */}
            <div className="hero-search-wrapper">
              <SearchBar
                placeholder="Search over 2,000+ curated volumes, authors, or subjects..."
                onChange={handleHeroSearch}
              />
            </div>

            <div className="hero-cta-group">
              <Link to="/books">
                <Button variant="amber" size="lg">
                  Explore Full Catalog →
                </Button>
              </Link>
              <Link to="/books?category=fiction">
                <Button variant="secondary" size="lg">
                  Browse Fiction
                </Button>
              </Link>
            </div>

            {/* Micro stats */}
            <div className="hero-stats-row">
              <div className="hero-stat-item">
                <span className="stat-number">24,000+</span>
                <span className="stat-label">Rare & Modern Editions</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat-item">
                <span className="stat-number">4.9 ★</span>
                <span className="stat-label">Reader Satisfaction</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Sustainable Packaging</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-book-stack">
              <div className="hero-book-front" style={{ width: '220px', aspectRatio: '2/3' }}>
                <BookCover book={featuredBooks[0] || { title: 'The Silent Patient', author: 'Alex Michaelides', category: 'crime-thriller' }} size="lg" />
              </div>
              <div className="hero-book-back" style={{ width: '190px', aspectRatio: '2/3' }}>
                <BookCover book={featuredBooks[1] || bestsellers[0] || { title: 'Atomic Habits', author: 'James Clear', category: 'motivation-selfhelp' }} size="md" />
              </div>
              <div className="hero-floating-quote">
                <span>“A room without books is like a body without a soul.”</span>
                <strong>— Cicero</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Tiles Section */}
      <section className="categories-tiles-section">
        <div className="container">
          <div className="section-intro">
            <span className="section-eyebrow">Explore Collections</span>
            <h2 className="section-title">Curated by Subject</h2>
          </div>

          <div className="category-tiles-grid">
            {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
              <Link
                key={cat.id}
                to={`/books?category=${cat.id}`}
                className="category-tile-card"
              >
                <span className="tile-icon">{cat.icon}</span>
                <h3 className="tile-title">{cat.name}</h3>
                <span className="tile-link-text">Browse Collection →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Carousels: Featured, Bestsellers, New Arrivals */}
      <div className="container">
        <BookCarousel
          subtitle="Curator's Spotlight"
          title="Featured Volumes"
          books={featuredBooks}
          viewAllLink="/books?filter=featured"
        />

        <BookCarousel
          subtitle="Reader Favorites"
          title="Weekly Bestsellers"
          books={bestsellers}
          viewAllLink="/books?sort=bestseller"
        />

        <BookCarousel
          subtitle="Fresh Off The Press"
          title="New Arrivals"
          books={newArrivals}
          viewAllLink="/books?sort=newest"
        />
      </div>

      {/* Banner promo */}
      <section className="container promo-banner-section">
        <div className="promo-banner-card">
          <div className="promo-banner-text">
            <span className="promo-pill">Exclusive Reader Club</span>
            <h2>Get 10% off your entire inaugural order</h2>
            <p>
              Use voucher code <strong>WELCOME10</strong> during checkout. Enjoy free express shipping
              for all orders above $50.
            </p>
            <Link to="/books">
              <Button variant="amber" size="md">
                Claim Offer & Shop Now
              </Button>
            </Link>
          </div>
          <div className="promo-banner-graphic">
            <span className="banner-art-icon">📖✨</span>
          </div>
        </div>
      </section>
    </div>
  );
}
