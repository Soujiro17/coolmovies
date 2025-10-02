import { FC, memo } from "react";
import { MovieReviewUI } from "../types";
import { MovieReviewCard } from ".";

interface MovieReviewsListProps {
  reviews: MovieReviewUI[];
}

const MovieReviewsList: FC<MovieReviewsListProps> = ({ reviews }) => {
  return reviews.map((review) => (
    <MovieReviewCard 
      key={review.id}
      title={review.title || "No Title"}
      body={review.body || "No review body"}
      rating={review.rating || 1}
      authorName={review.userByUserReviewerId?.name || "Anonymous"}
    />
  ));
};

export default memo(MovieReviewsList);
