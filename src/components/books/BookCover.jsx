import React, { useState, useEffect } from 'react';
import './BookCover.css';

// Category color palettes for typographic fallback covers
export const CATEGORY_COVER_THEMES = {
  'crime-thriller': {
    bg: 'linear-gradient(145deg, #450a0a, #7f1d1d)',
    accent: '#fca5a5',
    border: 'rgba(252, 165, 165, 0.35)',
    icon: '🕵️',
  },
  'motivation-selfhelp': {
    bg: 'linear-gradient(145deg, #78350f, #b45309)',
    accent: '#fde68a',
    border: 'rgba(253, 230, 138, 0.4)',
    icon: '⚡',
  },
  'fiction': {
    bg: 'linear-gradient(145deg, #134e4a, #0f766e)',
    accent: '#99f6e4',
    border: 'rgba(153, 246, 228, 0.35)',
    icon: '🖋️',
  },
  'sci-fi': {
    bg: 'linear-gradient(145deg, #1e1b4b, #3730a3)',
    accent: '#c7d2fe',
    border: 'rgba(199, 210, 254, 0.35)',
    icon: '🚀',
  },
  'philosophy': {
    bg: 'linear-gradient(145deg, #27272a, #3f3f46)',
    accent: '#e4e4e7',
    border: 'rgba(228, 228, 231, 0.35)',
    icon: '🏛️',
  },
  'technology': {
    bg: 'linear-gradient(145deg, #082f49, #0369a1)',
    accent: '#bae6fd',
    border: 'rgba(186, 230, 253, 0.35)',
    icon: '💻',
  },
  'history': {
    bg: 'linear-gradient(145deg, #451a03, #78350f)',
    accent: '#fed7aa',
    border: 'rgba(254, 215, 170, 0.4)',
    icon: '📜',
  },
  'art-design': {
    bg: 'linear-gradient(145deg, #500724, #be185d)',
    accent: '#fbcfe8',
    border: 'rgba(251, 207, 232, 0.35)',
    icon: '🎨',
  },
};

const DEFAULT_THEME = {
  bg: 'linear-gradient(145deg, #0f172a, #1e293b)',
  accent: '#cbd5e1',
  border: 'rgba(203, 213, 225, 0.35)',
  icon: '📚',
};

/**
 * Reusable BookCover component
 * - Fixed 2:3 aspect ratio
 * - Lazy loaded with skeleton placeholder
 * - Automatically falls back if image fails, times out, or naturalWidth < 50 (e.g. Open Library 1x1 GIF)
 * - Typographic generated cover matching category styling
 */
export default function BookCover({
  book = {},
  size = 'md', // 'sm' | 'md' | 'lg'
  className = '',
  style = {},
}) {
  const { title = 'Untitled Book', author = 'Unknown Author', category, isbn } = book;

  // Determine fast loading source URL:
  // For small/medium cards, Open Library Medium (-M.jpg) downloads ~10x faster than Large (-L.jpg)
  const getCoverSource = () => {
    let src =
      book.coverUrl ||
      book.coverImage ||
      (isbn ? `https://covers.openlibrary.org/b/isbn/${isbn.replace(/[^0-9]/g, '')}-L.jpg?default=false` : null);

    if (src && src.includes('covers.openlibrary.org') && size !== 'lg') {
      src = src.replace('-L.jpg', '-M.jpg');
    }
    return src;
  };

  const initialSrc = getCoverSource();

  const [hasError, setHasError] = useState(!initialSrc);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(initialSrc);

  // Sync state if book changes
  useEffect(() => {
    const src = getCoverSource();
    setCurrentSrc(src);
    setHasError(!src);
    setIsLoaded(false);

    if (!src) return;

    // Graceful timeout: if remote CDN takes longer than 2.5s, fall back to typographic cover
    const timer = setTimeout(() => {
      setIsLoaded((loaded) => {
        if (!loaded) {
          setHasError(true);
        }
        return loaded;
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, [book.coverUrl, book.coverImage, isbn, size]);

  const handleLoad = (e) => {
    // Open Library returns a tiny 1x1 image for unknown ISBNs
    if (e.target.naturalWidth < 50 || e.target.naturalHeight < 50) {
      setHasError(true);
      setIsLoaded(false);
    } else {
      setIsLoaded(true);
      setHasError(false);
    }
  };

  const handleError = () => {
    setHasError(true);
    setIsLoaded(false);
  };

  const theme = CATEGORY_COVER_THEMES[category] || DEFAULT_THEME;
  const altText = `${title} by ${author} book cover`;

  return (
    <div
      className={`book-cover-wrapper size-${size} ${className}`}
      style={style}
      data-testid="book-cover-wrapper"
    >
      {/* 1. Typographic Fallback / Base Cover Layer (Always ready with zero latency) */}
      <div
        className="book-cover-fallback"
        style={{ background: theme.bg }}
        role="img"
        aria-label={altText}
        data-testid="book-cover-fallback"
      >
        <div className="fallback-inner" style={{ borderColor: theme.border }}>
          <div className="fallback-decor-top">
            <span className="fallback-icon" aria-hidden="true">{theme.icon}</span>
            <div className="fallback-rule" style={{ backgroundColor: theme.border }} />
          </div>

          <div className="fallback-content">
            <h4 className="fallback-title" title={title}>{title}</h4>
            <div className="fallback-divider" style={{ backgroundColor: theme.accent }} />
            <p className="fallback-author">by {author}</p>
          </div>

          <div className="fallback-decor-bottom">
            <span className="fallback-branding" style={{ color: theme.accent }}>ATHENAEUM</span>
          </div>
        </div>
      </div>

      {/* 2. Real Image Layer (Overlays smoothly when loaded) */}
      {!hasError && currentSrc && (
        <img
          src={currentSrc}
          alt={altText}
          loading="lazy"
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className={`book-cover-img ${isLoaded ? 'is-loaded' : 'is-loading'}`}
          data-testid="book-cover-img"
        />
      )}
    </div>
  );
}
