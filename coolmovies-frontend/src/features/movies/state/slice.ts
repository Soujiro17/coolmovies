import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface MovieUI {
  id: string;
  movieDirectorId: string;
  releaseDate: string;
  title: string;
  imgUrl: string;
  userCreatorId: string;
  __typename: string;
}

interface MoviesState {
  movies: MovieUI[] | string[];
  loading?: boolean;
}

const initialState: MoviesState = {
  movies: [],
};

export const slice = createSlice({
  initialState,
  name: 'movies',
  reducers: {
    fetch: () => {},
    clearData: (state) => {
      state.movies = [];
    },
    loaded: (state, action: PayloadAction<{ data: any }>) => {
      state.movies = action.payload.data;
    },
    loadError: (state) => {
      state.movies = ['Error Fetching :('];
    }
  },
});

export const { actions } = slice;
export type SliceAction = typeof actions;
export default slice.reducer;
