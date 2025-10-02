import { Button, Rating, Snackbar, TextField } from "@mui/material";
import { css } from "@emotion/react";
import { FC, memo, useState } from "react";
import { useCreateMovieReviewMutation, MovieDocument } from "../../../generated/graphql";

interface MovieAddReviewProps {
  movieId: string;
}

const MovieAddReview: FC<MovieAddReviewProps> = ({ movieId }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(1);
  const [snackbar, setSnackbar] = useState({ 
    open: false, 
    message: "", 
    severity: "success"
  });

  const [createReview, { loading, error }] = useCreateMovieReviewMutation({
    refetchQueries: [
      {
        query: MovieDocument,
        variables: { id: movieId },
      },
    ],
    awaitRefetchQueries: true,
  });

  const handleCreateReview = async () => {

    if (!title || !body || !rating) {
      setSnackbar({ open: true, message: "Please fill in all fields", severity: "error" });
      return;
    }

    try {
      await createReview({
        variables: {
          title,
          body,
          rating,
          movieId,
          userReviewerId: "65549e6a-2389-42c5-909a-4475fdbb3e69", // hardcoded for simplicity
        },
      });

      setSnackbar({ open: true, message: "Review submitted successfully", severity: "success" });
      setTitle("");
      setBody("");
      setRating(1);

    } catch (err) {
      console.error("Failed to create review:", err);
    }
  };

  return (
    <div css={styles.movieAddReview}>
      <div css={styles.movieAddReviewHeader}>
        <TextField
          id="outlined-basic"
          label="Review Title"
          variant="outlined"
          name="review-title"
          fullWidth
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Rating
          name="review-movie-rating"
          value={rating}
          onChange={(event, newValue) => {
            setRating(newValue || 0);
          }}
        />
      </div>
      <TextField
        id="outlined-multiline-flexible"
        placeholder="Write your review..."
        label="Review Body"
        name="review-body"
        fullWidth
        multiline
        minRows={2}
        maxRows={2}
        onChange={(e) => setBody(e.target.value)}
        value={body}
      />
      {error && <p style={{ color: "red" }}>Error: {error.message}</p>}
      <Button
        disabled={loading}
        variant="contained"
        sx={{ marginTop: "1rem" }}
        onClick={handleCreateReview}
      >
        {loading ? "Submitting..." : "Submit Review"}
      </Button>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        message={snackbar.message}

      />
    </div>
  );
};

const styles = {
  movieAddReview: css({
    marginBottom: "2rem",
  }),

  movieAddReviewHeader: css({
    display: "flex",
    alignItems: "center",
    marginBottom: "1rem",
    gap: "1rem",
  }),
};

export default memo(MovieAddReview);
