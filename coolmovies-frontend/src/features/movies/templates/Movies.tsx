import { memo } from 'react';
import MoviesList from '../components/MoviesList';
import MoviesLayout from '../layouts/MoviesLayout';

const Movies = () => {
  return (
    <MoviesLayout title='EcoPortal Coolmovies'>
      <MoviesList />
    </MoviesLayout>
  );
};

export default memo(Movies);
