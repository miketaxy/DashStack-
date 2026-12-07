import { State } from '../models/state';
import { Observable, map, startWith, catchError, of } from 'rxjs';

export function generateState<T>(data$: Observable<T>): Observable<State<T>> {
  return data$.pipe(
    map((data): State<T> => ({
      status: 'success',
      data,
    })),

    startWith<State<T>>({
      status: 'loading',
    }),

    catchError((error: unknown) =>
      of<State<T>>({
        status: 'error',
        error: error instanceof Error ? error.message : String(error),
      }),
    ),
  );
}
