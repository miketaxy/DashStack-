import { State } from '../models/state';
import { Observable, map, startWith, catchError, of, delay } from 'rxjs';

export function generateState<T>(data$: Observable<T>): Observable<State<T>> {
  const delayMs = Math.random() * 5000;

  return data$.pipe(
    delay(delayMs),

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
