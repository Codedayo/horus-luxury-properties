import React from 'react';
import { render, screen, waitFor } from '@/test/test-utils';
import { describe, it, expect } from 'vitest';
import PropertyShowcase from '../PropertyShowcase';

describe('PropertyShowcase', () => {
  it('renders section header with featured properties message', async () => {
    render(<PropertyShowcase showGlobalStats={true} />);
    
    await waitFor(() => {
      expect(screen.getByText('Featured Properties')).toBeInTheDocument();
      expect(screen.getByText('Handpicked luxury properties for your next adventure')).toBeInTheDocument();
    });
  });

  it('displays featured properties', async () => {
    render(<PropertyShowcase showGlobalStats={true} />);
    
    await waitFor(() => {
      expect(screen.getByText('Aman Venice - Grand Canal Palace')).toBeInTheDocument();
      expect(screen.getByText('Bora Bora Overwater Villa - Four Seasons')).toBeInTheDocument();
    });
  });

  it('shows property locations and prices', async () => {
    render(<PropertyShowcase showGlobalStats={true} />);
    
    await waitFor(() => {
      expect(screen.getByText(/Venice, Italy/)).toBeInTheDocument();
      // Check for price in both USD and EUR formats
      const priceElements = screen.queryAllByText(/\$3,500|€3,500/);
      expect(priceElements.length).toBeGreaterThan(0);
      expect(screen.getByText(/Bora Bora, French Polynesia/)).toBeInTheDocument();
      const priceElements2 = screen.queryAllByText(/\$2,800|€2,800/);
      expect(priceElements2.length).toBeGreaterThan(0);
    });
  });

  it('displays global stats', async () => {
    render(<PropertyShowcase showGlobalStats={true} />);
    
    await waitFor(() => {
      expect(screen.getByText('100+')).toBeInTheDocument();
      expect(screen.getByText('4.7/5')).toBeInTheDocument();
    });
  });

  it('renders explore destinations CTA button', async () => {
    render(<PropertyShowcase showGlobalStats={true} />);
    
    await waitFor(() => {
      expect(screen.getByText('Explore All Destinations')).toBeInTheDocument();
    });
  });

  it('has proper accessibility attributes', async () => {
    render(<PropertyShowcase showGlobalStats={true} />);
    
    await waitFor(() => {
      const section = screen.getByRole('region');
      expect(section).toHaveAttribute('aria-labelledby', 'property-showcase-title');
      expect(section).toHaveAttribute('id', 'property-showcase');
    });
  });

  it('supports keyboard navigation for explore button', async () => {
    render(<PropertyShowcase showGlobalStats={true} />);
    
    await waitFor(() => {
      const exploreButton = screen.getByText('Explore All Destinations');
      expect(exploreButton).toHaveAttribute('tabIndex', '0');
    });
  });

  it('has proper ARIA labels for interactive elements', async () => {
    render(<PropertyShowcase showGlobalStats={true} />);
    
    await waitFor(() => {
      const searchInput = screen.getByPlaceholderText('Search properties...');
      expect(searchInput).toBeInTheDocument();
      
      const exploreButton = screen.getByText('Explore All Destinations');
      expect(exploreButton).toHaveAttribute('aria-label', 'Explore all destinations and regions');
    });
  });

  it('maintains proper focus management', async () => {
    render(<PropertyShowcase showGlobalStats={true} />);
    
    await waitFor(() => {
      const exploreButton = screen.getByText('Explore All Destinations');
      expect(exploreButton).toBeInTheDocument();
      // Focus management is handled by the button's tabIndex
      expect(exploreButton).toHaveAttribute('tabIndex', '0');
    });
  });
}); 