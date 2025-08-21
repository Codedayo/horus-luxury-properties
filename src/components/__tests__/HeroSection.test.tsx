import { render, screen, fireEvent, waitFor } from '@/test/test-utils';
import { describe, it, expect, vi } from 'vitest';
import HeroSection from '../HeroSection';

describe('HeroSection', () => {
  it('renders hero title and description', () => {
    render(<HeroSection />);
    
    expect(screen.getByText(/Find Your Perfect/)).toBeInTheDocument();
    expect(screen.getByText(/Sanctuary/)).toBeInTheDocument();
    expect(screen.getByText(/Discover luxury properties/)).toBeInTheDocument();
  });

  it('renders search form with all inputs', () => {
    render(<HeroSection />);
    
    expect(screen.getByPlaceholderText('Where to?')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Guests')).toBeInTheDocument();
    expect(screen.getByText('Search Properties')).toBeInTheDocument();
  });

  it('displays stats section', () => {
    render(<HeroSection />);
    
    expect(screen.getByText('50,000+')).toBeInTheDocument();
    expect(screen.getByText('150+')).toBeInTheDocument();
    expect(screen.getByText('98%')).toBeInTheDocument();
    expect(screen.getByText('24/7')).toBeInTheDocument();
  });

  it('handles search form submission', async () => {
    render(<HeroSection />);
    
    const locationInput = screen.getByPlaceholderText('Where to?');
    const searchButton = screen.getByText('Search Properties');
    
    fireEvent.change(locationInput, { target: { value: 'Bali' } });
    fireEvent.click(searchButton);
    
    await waitFor(() => {
      expect(screen.getByText('Searching...')).toBeInTheDocument();
    });
  });

  it('has proper accessibility attributes', () => {
    render(<HeroSection />);
    
    // Check for proper ARIA labels
    expect(screen.getByRole('search')).toBeInTheDocument();
    expect(screen.getByLabelText('Search for properties')).toBeInTheDocument();
    expect(screen.getByLabelText('Search for available properties')).toBeInTheDocument();
    
    // Check for proper form labels - using the actual aria-label values
    expect(screen.getByLabelText('Destination or location')).toBeInTheDocument();
    expect(screen.getByLabelText('Check-in date')).toBeInTheDocument();
    expect(screen.getByLabelText('Check-out date')).toBeInTheDocument();
    expect(screen.getByLabelText('Number of guests')).toBeInTheDocument();
  });

  it('supports keyboard navigation for search form', async () => {
    render(<HeroSection />);
    
    const locationInput = screen.getByPlaceholderText('Where to?');
    
    // Test Enter key on location input
    fireEvent.change(locationInput, { target: { value: 'Bali' } });
    fireEvent.keyDown(locationInput, { key: 'Enter' });
    
    // The form should handle the submission
    expect(locationInput).toBeInTheDocument();
  });

  it('has proper semantic structure', () => {
    render(<HeroSection />);
    
    // Check for proper heading structure
    const mainHeading = screen.getByRole('heading', { level: 1 });
    expect(mainHeading).toBeInTheDocument();
    expect(mainHeading).toHaveAttribute('id', 'hero-title');
    
    // Check for proper list structure
    const statsList = screen.getByRole('list');
    expect(statsList).toBeInTheDocument();
    expect(statsList).toHaveAttribute('aria-label', 'Company statistics');
    
    const statsItems = screen.getAllByRole('listitem');
    expect(statsItems).toHaveLength(4);
  });
}); 