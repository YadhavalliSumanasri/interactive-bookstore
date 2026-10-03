import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

export default function NotFound() {
  return (
    <div
      className="container animate-fade-in"
      style={{
        minHeight: '65vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'var(--space-16) var(--space-4)',
      }}
      role="main"
    >
      <div style={{ fontSize: '5rem', marginBottom: 'var(--space-2)' }}>📖🔍</div>
      <h1
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'var(--font-size-5xl)',
          color: 'var(--color-primary)',
          marginBottom: 'var(--space-2)',
        }}
      >
        404
      </h1>
      <h2 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-3)' }}>
        This Page Has Wandered Off The Shelf
      </h2>
      <p
        style={{
          color: 'var(--color-text-secondary)',
          maxWidth: '500px',
          marginBottom: 'var(--space-8)',
          lineHeight: '1.7',
        }}
      >
        The volume or passage you were seeking seems to have been misplaced from our digital
        collection or never existed in this edition.
      </p>

      <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/">
          <Button variant="primary" size="lg">
            Return to Sanctuary Home
          </Button>
        </Link>
        <Link to="/books">
          <Button variant="outline" size="lg">
            Browse All Books
          </Button>
        </Link>
      </div>
    </div>
  );
}
