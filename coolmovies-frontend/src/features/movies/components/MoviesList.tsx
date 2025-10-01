import React, { FC, memo, useEffect } from 'react';
import { css } from '@emotion/react';
import { useAppDispatch, useAppSelector } from '../../../state';
import { moviesActions } from '../state';
import { Paper, Rating, Typography } from '@mui/material';
import Image from 'next/image';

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
      {moviesState.movies?.map((movie) => {
        if (typeof movie === 'string') return <Typography key={movie} color="error">{movie}</Typography>

        return <a href='#' key={movie?.id} css={styles.movieItem}>
          <Image css={styles.movieItemImage} src={movie?.imgUrl} alt={movie?.title} width={200} height={300} />
          <div css={styles.movieItemBody}>
            <Typography variant="h5">{movie?.title}</Typography>
            <div css={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', justifyContent: 'space-between'}}>
              <Typography variant='subtitle2' css={styles.movieItemReleaseDate}>{movie?.releaseDate}</Typography>
              <Rating size='small' name="read-only" value={4} readOnly />
            </div>
            <Typography variant='body2' css={styles.movieItemDescription}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, alias nam, quam distinctio tempora voluptatibus provident obcaecati quis aliquid praesentium, minima dolores exercitationem autem. Quibusdam suscipit fugit dolorem perspiciatis laborum!</Typography>
          </div>
        </a>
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
  movieItem: css({
    display: "flex",
    border: "0",
    borderRadius: 8,
    overflow: 'hidden',
    width: "100%",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    transition: "box-shadow 0.3s ease-in-out",

    "&:hover": {
      boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      textDecoration: 'none',
    },
  }),
  movieItemImage: css({
    objectFit: 'contain',
  }),
  movieItemBody: css({
    width: '100%',
    padding: '1rem',
  }),
  movieItemReleaseDate: css({
    color: 'gray',
  }),
  movieItemDescription: css({
    fontSize: '0.9rem',
  })
};

export default memo(MoviesList);
