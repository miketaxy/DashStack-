export type State<T> = LoadingState | BaseState<T> | ErrorState;
interface LoadingState {
  status: 'loading';
}
interface BaseState<T> {
  status: 'success';
  data: T;
}

interface ErrorState {
  status: 'error';
  error: string;
}
