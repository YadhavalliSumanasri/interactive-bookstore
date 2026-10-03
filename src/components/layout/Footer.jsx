import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToast } from '../../store/slices/uiSlice';
import { isValidEmail } from '../../utils/validators';
import './Footer.css';

export default function Footer() {
  const dispatch = useDispatch();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      dispatch(addToast({ message: 'Please enter a valid email address', type: 'error' }));
      return;
    }
    setIsSubscribed(true);
    dispatch(
      addToast({
        message: 'Welcome to Athenaeum Society! Check your inbox for your 10% coupon.',
        type: 'success',
      })
    );
    setNewsletterEmail('');
  };

  return (
    <footer className="footer-root">
      {/* Trust Strip */}
      <section className="trust-strip">
        <div className="container trust-grid">
          <div className="trust-card">
            <span className="trust-icon">📦</span>
            <div className="trust-info">
              <h4 className="trust-title">Free Express Shipping</h4>
              <p className="trust-desc">Complimentary delivery on all orders over $50</p>
            </div>
          </div>
          <div className="trust-card">
            <span className="trust-icon">🛡️</span>
            <div className="trust-info">
              <h4 className="trust-title">Secure Encrypted Payments</h4>
              <p className="trust-desc">256-bit TLS encryption with mock Stripe</p>
            </div>
          </div>
          <div className="trust-card">
            <span className="trust-icon">🔄</span>
            <div className="trust-info">
              <h4 className="trust-title">30-Day Effortless Returns</h4>
              <p className="trust-desc">Hassle-free return labels for all items</p>
            </div>
          </div>
          <div className="trust-card">
            <span className="trust-icon">☕</span>
            <div className="trust-info">
              <h4 className="trust-title">Curated by Bibliophiles</h4>
              <p className="trust-desc">Hand-selected editions and classics</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer Content */}
      <div className="main-footer-body">
        <div className="container footer-grid">
          {/* Brand Info */}
          <div className="footer-column brand-col">
            <div className="footer-brand-logo">
              <span className="footer-brand-title">ATHENAEUM</span>
              <span className="footer-brand-tagline">Books for the inquiring mind</span>
            </div>
            <p className="footer-about-text">
              An independent sanctuary for literature, science, philosophy, and architectural
              curiosities. We believe every home deserves a library of timeless thought.
            </p>
            <div className="footer-social-icons">
              <a href="#twitter" aria-label="Twitter">𝕏</a>
              <a href="#instagram" aria-label="Instagram">📸</a>
              <a href="#goodreads" aria-label="Goodreads">📚</a>
              <a href="#github" aria-label="GitHub">🐙</a>
            </div>
          </div>

          {/* Catalog Categories */}
          <div className="footer-column">
            <h5 className="footer-col-title">Explore Catalog</h5>
            <ul className="footer-link-list">
              <li><Link to="/books?category=fiction">Literary Fiction</Link></li>
              <li><Link to="/books?category=sci-fi">Sci-Fi & Fantasy</Link></li>
              <li><Link to="/books?category=philosophy">Philosophy & Mind</Link></li>
              <li><Link to="/books?category=technology">Technology & Code</Link></li>
              <li><Link to="/books?category=history">History & Memoir</Link></li>
              <li><Link to="/books?category=art-design">Art & Architecture</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h5 className="footer-col-title">Customer Care</h5>
            <ul className="footer-link-list">
              <li><Link to="/orders">Order History & Tracking</Link></li>
              <li><Link to="/cart">Review Bag</Link></li>
              <li><Link to="/wishlist">Saved Favorites</Link></li>
              <li><a href="#faq">Shipping FAQs</a></li>
              <li><a href="#privacy">Privacy & Terms</a></li>
              <li><a href="#contact">Contact Archivist</a></li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="footer-column newsletter-col" id="newsletter">
            <h5 className="footer-col-title">The Athenaeum Dispatch</h5>
            <p className="newsletter-desc">
              Subscribe for weekly book essays, author interviews, and exclusive collector sales.
            </p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <div className="newsletter-input-group">
                <input
                  type="email"
                  placeholder="Enter your email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-submit-btn">
                  Join
                </button>
              </div>
            </form>
            {isSubscribed && (
              <p className="newsletter-success">
                ✓ Thank you for subscribing! Your member code is <strong>WELCOME10</strong>.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="footer-bottom-bar">
        <div className="container footer-bottom-content">
          <p>© {new Date().getFullYear()} Athenaeum Booksellers Inc. Crafted for book enthusiasts worldwide.</p>
          <div className="footer-badges-strip">
            <span>☕ Fair Trade Books</span>
            <span>🌱 100% Recycled Packaging</span>
            <span>⚡ Carbon Neutral Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
