import React, { FC, memo, useEffect } from 'react';
import { css } from '@emotion/react';
import { useAppDispatch, useAppSelector } from '../../../state';
import { moviesActions } from '../state';
import { Typography } from '@mui/material';
import MovieCard from './MovieCard';

type MoviesListProps = {
};

const MoviesList: FC<MoviesListProps> = () => {
  const dispatch = useAppDispatch();
  const moviesState = useAppSelector((state) => state.movies);


  useEffect(() => {
    dispatch(moviesActions.fetch())
  }, [dispatch])

  return (
    <div css={styles.moviesList}>
      {moviesState.movies?.map((movie, index) => {
        if (typeof movie === 'string') return <Typography key={movie} color="error">{movie}</Typography>

        return <MovieCard 
          key={movie.id}  
          id={movie.id}
          imgUrl={movie.imgUrl || '/no-image-available.png'}
          title={movie.title || 'No title'}
          releaseDate={movie.releaseDate || 'No release date'}
          // description={""}
          rating={ index % 2 === 0 ? 4 : 5 }
        />
      })}
    </div>
  );
};

const styles = {
  moviesList: css({
    display: 'grid',
    gridTemplateColumns: "repeat(3, minmax(200px, 1fr))",
    width: "100%",
    gap: "1rem",
  }),
};

export default memo(MoviesList);
