export { actions as uiActions } from './slice';
export { default as uiReducer } from './slice';
import { combineEpics } from 'redux-observable';
import { 
  snackBarEpic,
  loadThemeEpic, 
  initThemeEpic
} from './epics';

export const uiEpics = combineEpics(loadThemeEpic, snackBarEpic, initThemeEpic);
