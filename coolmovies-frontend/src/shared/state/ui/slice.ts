import { AlertColor, Theme } from '@mui/material';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';


interface UIState {
  theme: {
    palette: Pick<Theme['palette'], 'primary' | 'secondary'>;
  }
  snackbar: { 
    open: boolean, 
    message: string, 
    severity: AlertColor
  },
}

const initialState: UIState = {
  theme: {
    palette: {
      primary: {
        main: '#27a31c',
        light: '#38cc4c',
        dark: '#276b12',
        contrastText: '#f0f0f0',
      },
      secondary: {
        main: '#dccd00',
        light: '#fcff59',
        dark: '#979a00',
        contrastText: '#000000',
      },
    },
  },
  snackbar: {
    open: false,
    message: '',
    severity: 'info',
  },
};

export const slice = createSlice({
  initialState,
  name: 'ui',
  reducers: {
    initTheme(state) {
    },

    loadTheme(state, action: PayloadAction<UIState['theme']>) {
      state.theme = { ...action.payload };
    },

    showSnackBar(state, action: PayloadAction<UIState['snackbar']>) {
      state.snackbar = { ...action.payload, open: true };
    },

    hideSnackBar(state, action: PayloadAction<UIState['snackbar']>) {
      state.snackbar = { ...action.payload, open: false };
    }
  },
});

export const { actions } = slice;
export type SliceAction = typeof actions;
export default slice.reducer;
