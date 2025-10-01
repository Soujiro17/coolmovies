import { gql } from '@apollo/client';
import { Epic, StateObservable } from 'redux-observable';
import { Observable } from 'rxjs';
import { filter, map, switchMap } from 'rxjs/operators';

import { actions, SliceAction } from './slice';
import { RootState } from '../../../state/store';
import { EpicDependencies } from '../../../state/types';
import {
  AllMoviesDocument,
  AllMoviesQuery,
  AllMoviesQueryResult,
  AllMoviesQueryVariables,
} from '../../../generated/graphql';

// export const moviesEpic: Epic<
//   SliceAction['increment'],
//   any,
//   RootState,
//   EpicDependencies
// > = (action$, state$) =>
//   action$.pipe(
//     filter(actions.increment.match),
//     filter(() => Boolean(state$.value.movies.value % 2)),
//     map(() => actions.epicSideEffect())
//   );

export const moviesAsyncEpic: Epic<
  SliceAction['fetch'],
  any,
  RootState,
  EpicDependencies
> = (action$, state$, { client }) =>
  action$.pipe(
    filter(actions.fetch.match),
    switchMap(async () => {
      try {
        const result = await client.query<
          AllMoviesQuery,
          AllMoviesQueryVariables
        >({
          query: AllMoviesDocument,
          fetchPolicy: 'network-only',
        });

        // Only save nodes info in the state
        return actions.loaded({ data: result.data.allMovies?.nodes });
      } catch (err) {
        return actions.loadError();
      }
    })
  );
