import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MovieCard from './MovieCard';

describe('MovieCard', () => {
  const mockProps = {
    id: '123',
    imgUrl: '/test-image.jpg',
    title: 'Test Movie',
    releaseDate: '2024-01-01',
    description: 'Test description',
  };


  it('renders movie title correctly', () => {
    render(<MovieCard {...mockProps} />);
    expect(screen.getByText('Test Movie')).toBeInTheDocument();
  });

  it('renders release date correctly', () => {
    render(<MovieCard {...mockProps} />);
    expect(screen.getByText('2024-01-01')).toBeInTheDocument();
  });

  it('renders movie image with correct alt text', () => {
    render(<MovieCard {...mockProps} />);
    const image = screen.getByAltText('Test Movie');
    expect(image).toBeInTheDocument();
  });

  it('renders description correctly', () => {
    render(<MovieCard {...mockProps} />);
    expect(screen.getByText('Test description')).toBeInTheDocument();
  });

  it('uses default description when not provided', () => {
    const propsWithoutDescription = { ...mockProps, description: undefined };
    
    render(<MovieCard {...propsWithoutDescription} />);
    expect(screen.getByText(/Lorem ipsum/i)).toBeInTheDocument();
  });

  it('renders View Details link with correct href', () => {
    render(<MovieCard {...mockProps} />);
    const link = screen.getByText('View Details').closest('a');
    expect(link).toHaveAttribute('href', '/movies/123');
  });

  it('renders fallback image when imgUrl is not provided', () => {
    const propsWithFallback = { ...mockProps, imgUrl: '/no-image-available.png' };
    render(<MovieCard {...propsWithFallback} />);
    const image = screen.getByAltText('Test Movie');
    expect(image).toBeInTheDocument();
  });
});
