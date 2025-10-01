import { css } from "@emotion/react";
import { useRouter } from "next/router";
import { memo, useMemo } from "react";
import MoviesLayout from "../layouts/MoviesLayout";
import { useAppSelector } from "../../../state";
import Image from "next/image";
import { Container, Rating, Typography } from "@mui/material";

const MovieDetail = () => {
  const router = useRouter();
  const movieState = useAppSelector((state) => state.movies);

  const { id } = router.query;

  const movie = useMemo(() => {
    if (!id || Array.isArray(id)) return null;

    const movie =
      movieState.movies?.find((m) => typeof m !== "string" && m.id === id) ||
      null;

    if (typeof movie === "string") return null;

    return movie;
  }, [id, movieState.movies]);

  if (!movie) return null;

  return (
    <MoviesLayout>
      <Container>
        <div css={styles.movieDetail}>
          <Image
            src={movie.imgUrl}
            alt={movie?.title || "No title"}
            width={400}
            height={550}
          />
          <div>
            <Typography variant="h2">{movie.title}</Typography>
            <Typography variant="subtitle1" css={styles.movieItemReleaseDate}>
              {movie.releaseDate}
            </Typography>
            <Rating size="small" name="read-only" value={4} readOnly />
        <Typography mt={4} variant="body1">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae deserunt, quod mollitia dicta nemo corporis, omnis tempore excepturi veniam, animi qui. Accusantium consectetur nulla porro facilis aliquam ipsa molestias dolores! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum eaque fuga mollitia perspiciatis hic itaque dolor obcaecati accusantium eius, numquam dolorem porro aliquid rerum quidem iure distinctio quisquam earum. Saepe! Lorem ipsum dolor sit, amet consectetur adipisicing elit. Distinctio aliquam nihil pariatur porro optio obcaecati, consectetur magni possimus sed ducimus atque natus accusantium voluptatem nulla error eius voluptatum explicabo! Doloribus?
        </Typography>
          </div>
        </div>
      </Container>
    </MoviesLayout>
  );
};

const styles = {
  movieDetail: css({
    display: "flex",
    gap: "2rem",
  }),
  movieItemReleaseDate: css({
    color: "gray",
    fontStyle: "italic",
  }),
};

export default memo(MovieDetail);
