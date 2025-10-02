import { css } from "@emotion/react";
import { useRouter } from "next/router";
import { memo } from "react";
import MoviesLayout from "../layouts/MoviesLayout";
import Image from "next/image";
import { Container, Rating, Typography } from "@mui/material";
import { MovieReviews } from "../components";
import { useMovieQuery } from "../../../generated/graphql";

const MovieDetail = () => {
  const router = useRouter();

  const { id } = router.query;

  const { data: movie, loading, error } = useMovieQuery({
    variables: { id }
  });

  if(!id || Array.isArray(id)) return <MoviesLayout><Typography>No movie ID provided</Typography></MoviesLayout>

  if (loading) return <MoviesLayout><Typography>Loading...</Typography></MoviesLayout>
  if (error) return <MoviesLayout><Typography color="error">Error! {error.message}</Typography></MoviesLayout>

  if (!movie?.movieById) return null;

  const { title, releaseDate, imgUrl, movieReviewsByMovieId } = movie.movieById;
  const { nodes: reviews } = movieReviewsByMovieId;

  return (
    <MoviesLayout>
      <Container>
        <div css={styles.movieDetail}>
          <Image
            src={imgUrl}
            alt={title || "No title"}
            width={400}
            height={550}
          />
          <div>
            <Typography variant="h2">{title}</Typography>
            <Typography variant="subtitle1" css={styles.movieItemReleaseDate}>
              {releaseDate}
            </Typography>
            <Rating size="small" name="read-only" value={4} readOnly />
        <Typography mt={4} variant="body1">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae deserunt, quod mollitia dicta nemo corporis, omnis tempore excepturi veniam, animi qui. Accusantium consectetur nulla porro facilis aliquam ipsa molestias dolores! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum eaque fuga mollitia perspiciatis hic itaque dolor obcaecati accusantium eius, numquam dolorem porro aliquid rerum quidem iure distinctio quisquam earum. Saepe! Lorem ipsum dolor sit, amet consectetur adipisicing elit. Distinctio aliquam nihil pariatur porro optio obcaecati, consectetur magni possimus sed ducimus atque natus accusantium voluptatem nulla error eius voluptatum explicabo! Doloribus?
        </Typography>
          </div>
        </div>
        <MovieReviews
          movieId={id}
          reviews={reviews
            .filter((r): r is NonNullable<typeof r> => r !== null)
            .map((r) => ({
              ...r,
              userByUserReviewerId: r.userByUserReviewerId
                ? { id: (r.userByUserReviewerId as any).id, name: r.userByUserReviewerId.name }
                : undefined,
            }))}
        />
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
