import React from 'react';
import { Link } from 'react-router-dom';
import { Shirt, ArrowLeft } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
      <Shirt size={64} color="var(--color-accent-dark)" style={{ margin: '0 auto 1.5rem' }} />
      <span className="section-subtitle">Error 404</span>
      <h1 className="heading-serif" style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>
        Page Not Found
      </h1>
      <p style={{ color: 'var(--color-text-muted)', maxWidth: '450px', margin: '0 auto 2rem' }}>
        The apparel category or page you are looking for might have been moved or is temporarily unavailable.
      </p>
      <Link to="/" className="btn btn-primary">
        <ArrowLeft size={16} /> Return to Boutique Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
