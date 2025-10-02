import { Rating, Typography } from "@mui/material";
import { FC, memo } from "react";
import { css } from "@emotion/react";
import { Circle } from "@mui/icons-material";

interface MovieReviewCardProps {
  title: string;
  body: string;
  rating: number;
  authorName: string;
}
const MovieReviewCard: FC<MovieReviewCardProps> = ({
  title,
  body,
  rating,
  authorName,
}) => {
  return (
    <div>
      <div css={styles.reviewItemHeader}>
        <Circle css={styles.reviewItemAuthorPicture} />
        <Typography variant="subtitle2" fontWeight="bold">
          {authorName || "Anonymous"}
        </Typography>
      </div>
      <div css={styles.reviewItemSubHeader}>
        <Typography variant="subtitle1" fontWeight="bold">
          {title || "No Title"}
        </Typography>
        <Rating
          size="small"
          name="read-only"
          value={rating || 1}
          readOnly
        />
      </div>
      <Typography variant="body2">{body}</Typography>
      <hr />
    </div>
  );
};

const styles = {
  reviewsContainer: css({
    marginTop: "4rem",
  }),

  reviewItem: css({
    marginTop: "3rem",
  }),

  reviewItemHeader: css({
    display: "flex",
    alignItems: "center",
    gap: ".5rem",
  }),

  reviewItemAuthorPicture: css({
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    objectFit: "cover",
    fill: "#ccc",
  }),

  reviewItemSubHeader: css({
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  }),
};

export default memo(MovieReviewCard);
