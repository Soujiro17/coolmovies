import { MovieReview, User } from "../../../generated/graphql"

export type MovieReviewUI = Pick<MovieReview, 'id' | 'body' | 'rating' | 'title'> & {
  userByUserReviewerId?: Pick<User, 'id' | 'name'>
}