import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import MoviesList from './MoviesList';
import { moviesReducer } from '../state';

jest.mock('./MovieCard', () => {
  return function MockMovieCard({ title, id }: any) {
    return <div data-testid={`movie-card-${id}`}>{title}</div>;
  };
});

describe('MoviesList', () => {
  const createMockStore = (initialState: any) => {
    return configureStore({
      reducer: {
        movies: moviesReducer,
      },
      preloadedState: {
        movies: initialState,
      },
    });
  };

  it('renders empty list when no movies', () => {
    const store = createMockStore({
      movies: [],
      loading: false,
      error: null,
    });

    const { container } = render(
      <Provider store={store}>
        <MoviesList />
      </Provider>
    );

    const movieCards = container.querySelectorAll('[data-testid^="movie-card-"]');
    expect(movieCards).toHaveLength(0);
  });

  it('renders list of movies correctly', () => {
    const mockMovies = [
      {
        id: '1',
        title: 'Movie 1',
        releaseDate: '2024-01-01',
        imgUrl: '/image1.jpg',
      },
      {
        id: '2',
        title: 'Movie 2',
        releaseDate: '2024-02-01',
        imgUrl: '/image2.jpg',
      },
    ];

    const store = createMockStore({
      movies: mockMovies,
      loading: false,
      error: null,
    });

    render(
      <Provider store={store}>
        <MoviesList />
      </Provider>
    );

    expect(screen.getByText('Movie 1')).toBeInTheDocument();
    expect(screen.getByText('Movie 2')).toBeInTheDocument();
  });

  it('renders error message when movie is a string (error case)', () => {
    const store = createMockStore({
      movies: ['Error loading movie'],
      loading: false,
      error: null,
    });

    render(
      <Provider store={store}>
        <MoviesList />
      </Provider>
    );

    expect(screen.getByText('Error loading movie')).toBeInTheDocument();
  });

  it('uses grid layout with correct columns', () => {
    const store = createMockStore({
      movies: [],
      loading: false,
      error: null,
    });

    const { container } = render(
      <Provider store={store}>
        <MoviesList />
      </Provider>
    );

    const gridContainer = container.firstChild as HTMLElement;
    expect(gridContainer).toHaveStyle({
      display: 'grid',
    });
  });

  it('dispatches fetch action on mount', () => {
    const store = createMockStore({
      movies: [],
      loading: false,
      error: null,
    });

    const dispatchSpy = jest.spyOn(store, 'dispatch');

    render(
      <Provider store={store}>
        <MoviesList />
      </Provider>
    );

    expect(dispatchSpy).toHaveBeenCalled();
  });
});
