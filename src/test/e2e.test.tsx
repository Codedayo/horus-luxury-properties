import React from 'react';
import { render, screen, waitFor } from '@/test/test-utils';
import { describe, it, expect } from 'vitest';
import Index from '@/pages/Index';

describe('End-to-End Application Test', () => {
  it('renders the complete application with all main sections', async () => {
    render(<Index />);
    
    // Check hero section
    expect(screen.getByText(/Find Your Perfect/)).toBeInTheDocument();
    expect(screen.getByText(/Sanctuary/)).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Where to?')).toBeInTheDocument();
    
    // Check property showcase - wait for properties to load
    await waitFor(() => {
      expect(screen.getAllByText('Featured Properties').length).toBeGreaterThan(0);
    });
    
    await waitFor(() => {
      expect(screen.getAllByText(/Aman Venice/).length).toBeGreaterThan(0);
      expect(screen.getByText(/Bora Bora Overwater Villa/)).toBeInTheDocument();
    });
    
    // Check footer
    expect(screen.getByText(/© 2024 Horus Inc/)).toBeInTheDocument();
  });

  it('handles search functionality', async () => {
    render(<Index />);
    
    // Check search input is present
    const searchInput = screen.getByPlaceholderText('Where to?');
    expect(searchInput).toBeInTheDocument();
    
    // Check search button is present
    const searchButton = screen.getByRole('button', { name: /search/i });
    expect(searchButton).toBeInTheDocument();
  });

  it('displays property information correctly', async () => {
    render(<Index />);
    
    // Wait for properties to load
    await waitFor(() => {
      expect(screen.getByText(/Aman Venice/)).toBeInTheDocument();
    });
    
    // Check property showcase section
    const propertyShowcase = screen.getByRole('region');
    expect(propertyShowcase).toBeInTheDocument();
    
    // Wait for properties to load and check for specific property information
    await waitFor(() => {
          const priceElements = screen.queryAllByText(/\$3,500|€3,500/);
    expect(priceElements.length).toBeGreaterThan(0);
    const priceElements2 = screen.queryAllByText(/\$2,800|€2,800/);
      expect(priceElements2.length).toBeGreaterThan(0);
    });
  });

  it('shows global coverage statistics', async () => {
    render(<Index />);
    
    // Wait for global stats to load
    await waitFor(() => {
      expect(screen.getByText('100+')).toBeInTheDocument();
      expect(screen.getByText('4.7/5')).toBeInTheDocument();
    });
  });
}); 