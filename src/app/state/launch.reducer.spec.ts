import { launchReducer, initialState } from './launch.reducer';
import * as LaunchActions from './launch.actions';

describe('launchReducer', () => {
  it('copies the successful launch payload without mutating the previous state', () => {
    const launches = [{ flight_number: 1 }];

    const nextState = launchReducer(
      initialState,
      LaunchActions.loadLaunchesSuccess({ launches })
    );

    expect(nextState).not.toBe(initialState);
    expect(nextState.launches).toEqual(launches);
    expect(nextState.launches).not.toBe(launches);
    expect(initialState.launches).toEqual([]);
  });

  it('stores the loading error and ends the loading state', () => {
    const error = new Error('Unable to load launches');
    const loadingState = { ...initialState, loading: true };

    const nextState = launchReducer(
      loadingState,
      LaunchActions.loadLaunchesError({ error })
    );

    expect(nextState).toEqual({ ...loadingState, loading: false, error });
  });
});
