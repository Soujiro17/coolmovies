import { memo } from 'react';
import MoviesLayout from '../layouts/MoviesLayout';
import { MoviesList } from '../components';

const Movies = () => {
  return (
    <MoviesLayout title='EcoPortal Coolmovies'>
      <MoviesList />
    </MoviesLayout>
  );
};

export default memo(Movies);
