import { Epic } from 'redux-observable';
import { catchError, delay, filter, ignoreElements, map, mergeMap, tap } from 'rxjs/operators';

import { actions } from './slice';
import { RootState } from '../../../state/store';
import { EpicDependencies } from '../../../state/types';
import { Action } from 'redux';
import { EMPTY, of } from 'rxjs';

export const snackBarEpic: Epic<
  Action,
  any,
  RootState,
  EpicDependencies
> = (action$, state$) =>
  action$.pipe(
    filter(actions.showSnackBar.match),
    delay(3000),
    map(({ payload }) => actions.hideSnackBar({ ...payload, open: false })),
  );

export const initThemeEpic: Epic<
  Action,
  any,
  RootState,
  EpicDependencies
> = (action$, state$) => action$.pipe(
  filter(actions.initTheme.match),
  mergeMap(() => {
    const savedTheme = localStorage.getItem('theme');
    
    if(!savedTheme) return EMPTY

    try {
      const parsedTheme = JSON.parse(savedTheme);
      return of(actions.loadTheme(parsedTheme));
    } catch (error) {
      console.error('Failed to parse saved theme:', error);
      return EMPTY
    }
  }),
  catchError((error) => {
    console.error('Theme init epic error:', error);
    return EMPTY;
  })
)

export const loadThemeEpic: Epic<
  Action, 
  any, 
  RootState, 
  EpicDependencies
> = (action$, state$) => 
  action$.pipe(
    filter(actions.loadTheme.match),
    tap((action) => {
      localStorage.setItem('theme', JSON.stringify(action.payload));
    }),
    ignoreElements()
  );