import { FC, memo } from "react"
import { Divider } from "@mui/material";
import { css } from "@emotion/react";
import { MovieReviewUI } from "../types";
import { MovieAddReview, MovieReviewsList } from ".";

interface MovieReviewsProps {
  reviews: MovieReviewUI[];
  movieId: string;
}

const MovieReviews: FC<MovieReviewsProps> = ({ reviews, movieId }) => {
  return (
    <div css={styles.reviewsContainer}>
      <MovieAddReview movieId={movieId} />
      <Divider sx={{ margin: "1rem 0" }} />
      <MovieReviewsList reviews={reviews} />
    </div>
  )
}

const styles = {
  reviewsContainer: css({
    marginTop: "4rem",
  }),
};

export default memo(MovieReviews)