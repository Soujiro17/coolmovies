import { css } from "@emotion/react";
import { Rating, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { FC, memo } from "react";

interface MovieCardProps {
  imgUrl: string;
  title: string;
  releaseDate: string;
  description?: string;
  id: string;
  // rating: number;
}

const MovieCard: FC<MovieCardProps> = ({
  imgUrl,
  title,
  releaseDate,
  description = "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores sint ex, fuga perferendis quas error hic qui debitis labore nisi repellat similique et deserunt eaque odio assumenda optio delectus officia.",
  id,
  // rating,
}) => {
  return (
    <div key={id} css={styles.movieItem}>
      <Image
        css={styles.movieItemImage}
        src={imgUrl}
        alt={title}
        width={200}
        height={300}
      />
      <div css={styles.movieItemBody}>
        <Typography variant="h5">{title}</Typography>
        <div
          css={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "1rem",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="subtitle2" css={styles.movieItemReleaseDate}>
            {releaseDate}
          </Typography>
          {/* <Rating size="small" name="read-only" value={rating} readOnly /> */}
        </div>
        <Typography variant="body2" css={styles.movieItemDescription}>
          {description}
        </Typography>
        <Link href={`/movies/${id}`} style={{ textDecoration: "none" }}>
          <Typography
            variant="button"
            color="primary"
            sx={{ marginTop: "1rem", display: "inline-block" }}
          >
            View Details
          </Typography>
        </Link>
      </div>
    </div>
  );
};

const styles = {
  movieItem: css({
    display: "flex",
    border: "0",
    borderRadius: 8,
    overflow: "hidden",
    width: "100%",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  }),
  movieItemImage: css({
    objectFit: "contain",
  }),
  movieItemBody: css({
    width: "100%",
    padding: "1rem",
  }),
  movieItemReleaseDate: css({
    color: "gray",
  }),
  movieItemDescription: css({
    fontSize: "0.9rem",
  }),
};

export default memo(MovieCard);
